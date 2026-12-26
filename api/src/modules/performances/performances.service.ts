import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import {
  CursorPaginationDto,
  DEFAULT_TAKE,
} from 'src/common/dto/cursor-pagination.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { SetDto } from './dto/performance-set.dto';
import { PerformanceDto } from './dto/performance.dto';
import { UpdateSetDto } from './dto/update-performance-set.dto';
import { UpdatePerformanceDto } from './dto/update-performance.dto';

@Injectable()
export class PerformancesService {
  constructor(private prisma: PrismaService) {}

  private validateMeasurements(data: {
    weight?: number | Prisma.Decimal | null;
    reps?: number | null;
    duration?: number | null;
    distance?: number | Prisma.Decimal | null;
  }) {
    const hasMeasurement =
      data.weight != null ||
      data.reps != null ||
      data.duration != null ||
      data.distance != null;

    if (!hasMeasurement) {
      throw new BadRequestException('At least one measurement is required');
    }
  }
  async createPerformance(exerciseId: string, dto: PerformanceDto) {
    const exercise = await this.prisma.exercise.findUnique({
      where: { id: exerciseId },
      select: { id: true },
    });

    if (!exercise) {
      throw new NotFoundException('Exercise not found');
    }

    dto.sets.forEach((set) => this.validateMeasurements(set));

    return this.prisma.performance.create({
      data: {
        exerciseId,
        date: dto.date,
        restBetweenSets: dto.restBetweenSets,
        sets: {
          create: dto.sets,
        },
      },
      include: {
        sets: true,
      },
    });
  }

  async updatePerformance(performanceId: string, dto: UpdatePerformanceDto) {
    return this.prisma.$transaction(async (tx) => {
      const existing = await tx.performance.findUnique({
        where: { id: performanceId },
        include: { sets: true },
      });

      if (!existing) {
        throw new NotFoundException('Performance not found or not authorized');
      }

      if (dto.sets !== undefined) {
        dto.sets.forEach((set) => this.validateMeasurements(set));

        const existingIds = existing.sets.map((set) => set.id);

        const receivedIds = dto.sets
          .filter(
            (set): set is UpdateSetDto & { id: string } => set.id !== undefined,
          )
          .map((set) => set.id);

        if (receivedIds.some((id) => !existingIds.includes(id))) {
          throw new BadRequestException('Invalid set ID');
        }

        const idsToDelete = existingIds.filter(
          (id) => !receivedIds.includes(id),
        );

        const remainingCount =
          existing.sets.length -
          idsToDelete.length +
          dto.sets.filter((set) => !set.id).length;

        if (remainingCount < 1) {
          throw new BadRequestException(
            'A performance must contain at least one set',
          );
        }

        if (idsToDelete.length > 0) {
          await tx.performanceSet.deleteMany({
            where: {
              id: { in: idsToDelete },
              performanceId,
            },
          });
        }

        for (const set of dto.sets) {
          const { id, ...measurements } = set;

          if (id) {
            await tx.performanceSet.update({
              where: { id },
              data: measurements,
            });
          } else {
            await tx.performanceSet.create({
              data: {
                ...measurements,
                performanceId,
              },
            });
          }
        }
      }

      return tx.performance.update({
        where: { id: performanceId },
        data: {
          ...(dto.date !== undefined && { date: dto.date }),
          ...(dto.restBetweenSets !== undefined && {
            restBetweenSets: dto.restBetweenSets,
          }),
        },
        include: {
          sets: true,
        },
      });
    });
  }

  async deletePerformance(performanceId: string) {
    const existing = await this.prisma.performance.findUnique({
      where: { id: performanceId },
    });

    if (!existing) {
      throw new NotFoundException('Performance not found or not authorized');
    }

    return this.prisma.performance.delete({
      where: { id: performanceId },
    });
  }

  async findAll(exerciseId: string, cursorPagination: CursorPaginationDto) {
    const { cursor, take = DEFAULT_TAKE } = cursorPagination;

    const exercise = await this.prisma.exercise.findUnique({
      where: { id: exerciseId },
      select: {
        id: true,
        title: true,
        prCalculations: true,
      },
    });

    if (!exercise) {
      throw new NotFoundException(`Exercise with id ${exerciseId} not found`);
    }

    let cursorDate: Date | undefined;
    let cursorId: string | undefined;

    if (cursor) {
      const cursorPerformance = await this.prisma.performance.findFirst({
        where: {
          id: cursor,
          exerciseId,
        },
        select: {
          id: true,
          date: true,
        },
      });

      if (!cursorPerformance) {
        throw new NotFoundException('Cursor not found');
      }

      cursorDate = cursorPerformance.date;
      cursorId = cursorPerformance.id;
    }

    const cursorFilter =
      cursorDate && cursorId
        ? {
            OR: [
              { date: { lt: cursorDate } },
              {
                date: cursorDate,
                id: { lt: cursorId },
              },
            ],
          }
        : {};

    const [results, total] = await Promise.all([
      this.prisma.performance.findMany({
        where: {
          exerciseId,
          ...cursorFilter,
        },
        include: {
          sets: true,
        },
        orderBy: [{ date: 'desc' }, { id: 'desc' }],
        take: take + 1,
      }),
      this.prisma.performance.count({
        where: { exerciseId },
      }),
    ]);

    const hasMore = results.length > take;
    const data = hasMore ? results.slice(0, take) : results;

    return {
      exercise,
      data,
      total,
      nextCursor: hasMore ? data.at(-1)?.id : null,
      hasMore,
    };
  }

  async findOne(exerciseId: string, performanceId: string) {
    const performance = await this.prisma.performance.findFirst({
      where: {
        id: performanceId,
        exerciseId,
      },
      include: {
        sets: true,
        exercise: {
          select: {
            prCalculations: true,
            title: true,
          },
        },
      },
    });

    if (!performance) {
      throw new NotFoundException('Performance not found or not authorized');
    }

    return performance;
  }

  async createSet(performanceId: string, dto: SetDto) {
    const performance = await this.prisma.performance.findUnique({
      where: { id: performanceId },
    });

    if (!performance) {
      throw new NotFoundException('Performance not found');
    }

    this.validateMeasurements(dto);

    return this.prisma.performanceSet.create({
      data: {
        performanceId,
        ...dto,
      },
    });
  }

  async deleteSet(performanceId: string, setId: string) {
    return this.prisma.$transaction(async (tx) => {
      const performance = await tx.performance.findUnique({
        where: { id: performanceId },
        include: { sets: true },
      });

      if (!performance) {
        throw new NotFoundException('Performance not found');
      }

      if (performance.sets.length <= 1) {
        throw new BadRequestException(
          'A performance must contain at least one set',
        );
      }

      const set = performance.sets.find((item) => item.id === setId);

      if (!set) {
        throw new NotFoundException('Set not found');
      }

      await tx.performanceSet.delete({
        where: { id: setId },
      });

      return { success: true };
    });
  }
}
