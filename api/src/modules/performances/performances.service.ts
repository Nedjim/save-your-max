import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreatePerformanceDto } from './dto/create-performance.dto';
import { CursorPaginationDto, DEFAULT_TAKE } from './dto/cursor-pagination.dto';
import { UpdatePerformanceDto } from './dto/update-performance.dto';

@Injectable()
export class PerformancesService {
  constructor(private prisma: PrismaService) {}

  async create(exerciseId: string, data: CreatePerformanceDto) {
    const { date, weight, reps } = data;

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
        exercise: {
          connect: { id: exerciseId },
        },
      },
    });
  }

  async update(performanceId: string, dto: UpdatePerformanceDto) {
    const updated = await this.prisma.performance.updateMany({
      where: {
        id: performanceId,
      },
      data: dto,
    });

    if (updated.count === 0) {
      throw new Error('Performance not found or not authorized');
    }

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
