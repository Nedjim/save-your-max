import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreatePerformanceDto } from './dto/create-performance.dto';
import { CursorPaginationDto, DEFAULT_TAKE } from './dto/cursor-pagination.dto';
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

  async create(exerciseId: string, data: CreatePerformanceDto) {
    this.validateMeasurements(data);

    const { date, weight, reps, duration, distance } = data;

    const exercise = await this.prisma.exercise.findUnique({
      where: { id: exerciseId },
    });

    if (!exercise) {
      throw new NotFoundException(`Exercise with id ${exerciseId} not found`);
    }

    return await this.prisma.performance.create({
      data: {
        date,
        weight,
        reps,
        duration,
        distance,
        exercise: {
          connect: { id: exerciseId },
        },
      },
    });
  }

  async update(performanceId: string, dto: UpdatePerformanceDto) {
    const existing = await this.prisma.performance.findFirst({
      where: {
        id: performanceId,
      },
    });

    if (!existing) {
      throw new NotFoundException('Performance not found or not authorized');
    }

    const merged = {
      weight: dto.weight === undefined ? existing.weight : dto.weight,
      reps: dto.reps === undefined ? existing.reps : dto.reps,
      duration: dto.duration === undefined ? existing.duration : dto.duration,
      distance: dto.distance === undefined ? existing.distance : dto.distance,
    };

    this.validateMeasurements(merged);

    const updated = await this.prisma.performance.update({
      where: { id: performanceId },
      data: dto,
    });

    return updated;
  }

  async delete(performanceId: string) {
    return await this.prisma.performance.delete({
      where: { id: performanceId },
    });
  }

  async findAll(
    exerciseId: string,
    { cursor, take = DEFAULT_TAKE }: CursorPaginationDto,
  ) {
    const exercise = await this.prisma.exercise.findUnique({
      where: { id: exerciseId },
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
      data,
      total,
      nextCursor: hasMore ? data.at(-1)?.id : null,
      hasMore,
    };
  }
}
