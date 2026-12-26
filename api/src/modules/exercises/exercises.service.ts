import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { DEFAULT_TAKE } from '../../common/dto/cursor-pagination.dto';
import { CreateExercisesDto } from './dto/create-exercise.dto';
import { FindExercisesDto } from './dto/find-exercises.dto';

@Injectable()
export class ExercisesService {
  constructor(private prisma: PrismaService) {}

  async create(profileId: string, dto: CreateExercisesDto) {
    try {
      return await this.prisma.exercise.create({
        data: {
          title: dto.title.trim(),
          prCalculations: dto.prCalculations ?? [],
          profile: {
            connect: { id: profileId },
          },
        },
      });
    } catch (error) {
      if (error.code === 'P2002') {
        throw new ConflictException(
          'An exercise with this title already exists',
        );
      }

      throw error;
    }
  }

  async delete(profileId: string, exerciseId: string) {
    const deleted = await this.prisma.exercise.deleteMany({
      where: {
        profileId,
        id: exerciseId,
      },
    });

    if (deleted.count === 0) {
      throw new Error('Exercise not found or not authorized');
    }

    return deleted;
  }

  async findOne(profileId: string, exerciseId: string) {
    const exercise = await this.prisma.exercise.findUnique({
      where: {
        profileId,
        id: exerciseId,
      },
    });

    if (!exercise) {
      throw new NotFoundException('Exercise not found');
    }

    return exercise;
  }

  async findAll(profileId: string, cursorPagination: FindExercisesDto) {
    const { cursor, take = DEFAULT_TAKE, search } = cursorPagination;

    const normalizedSearch = search?.trim();

    const baseWhere: Prisma.ExerciseWhereInput = {
      profileId,
    };

    const where: Prisma.ExerciseWhereInput = {
      profileId,
      ...baseWhere,
      ...(normalizedSearch && {
        title: {
          contains: normalizedSearch,
          mode: 'insensitive',
        },
      }),
    };

    let cursorTitle: string | undefined;
    let cursorId: string | undefined;

    if (cursor) {
      const cursorExercise = await this.prisma.exercise.findFirst({
        where: {
          id: cursor,
          profileId,
        },
        select: {
          id: true,
          title: true,
        },
      });

      if (!cursorExercise) {
        throw new NotFoundException('Cursor not found');
      }

      cursorTitle = cursorExercise.title;
      cursorId = cursorExercise.id;
    }

    const cursorFilter =
      cursorTitle !== undefined && cursorId !== undefined
        ? {
            OR: [
              {
                title: {
                  gt: cursorTitle,
                },
              },
              {
                title: cursorTitle,
                id: {
                  gt: cursorId,
                },
              },
            ],
          }
        : {};

    const [results, total, totalCount] = await Promise.all([
      this.prisma.exercise.findMany({
        where: { ...where, ...cursorFilter },
        orderBy: [{ title: 'asc' }, { id: 'asc' }],
        take: take + 1,
      }),
      this.prisma.exercise.count({ where }),
      this.prisma.exercise.count({ where: baseWhere }),
    ]);

    const hasMore = results.length > take;
    const data = hasMore ? results.slice(0, take) : results;

    return {
      data,
      total,
      totalCount,
      nextCursor: hasMore ? data.at(-1)?.id : null,
      hasMore,
    };
  }
}
