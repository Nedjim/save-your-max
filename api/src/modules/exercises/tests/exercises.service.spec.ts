import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { Prisma } from '@prisma/client';
import { DEFAULT_TAKE } from 'src/common/dto/cursor-pagination.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateExercisesDto } from '../dto/create-exercise.dto';
import { UpdateExerciseDto } from '../dto/update-exercise.dto';
import { ExercisesService } from '../exercises.service';
import { ExerciseSortValue } from '../types';
import { prismaServiceMock } from './prisma.mock';

describe('ExercisesService', () => {
  let service: ExercisesService;

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ExercisesService,
        {
          provide: PrismaService,
          useValue: prismaServiceMock,
        },
      ],
    }).compile();

    service = module.get<ExercisesService>(ExercisesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create an exercise for a profile', async () => {
    const profileId = 'profile-id';
    const id = 'exercise-123';

    const dto = {
      title: 'Deadlift',
      metrics: ['WEIGHT'],
    } satisfies CreateExercisesDto;

    const expectedExercise = {
      profileId,
      id,
      metrics: ['WEIGHT'],
    };

    prismaServiceMock.exercise.create.mockResolvedValue(expectedExercise);

    await expect(service.create(profileId, dto)).resolves.toEqual(
      expectedExercise,
    );

    expect(prismaServiceMock.exercise.create).toHaveBeenCalledTimes(1);

    expect(prismaServiceMock.exercise.create).toHaveBeenCalledWith({
      data: {
        ...dto,
        profile: {
          connect: { id: profileId },
        },
      },
    });
  });

  it('should delete an exercise for a profile', async () => {
    const profileId = 'profile-id';
    const id = 'exercise-123';
    const expectedResult = { count: 1 };

    prismaServiceMock.exercise.deleteMany.mockResolvedValue(expectedResult);

    await expect(service.delete(profileId, id)).resolves.toEqual(
      expectedResult,
    );

    expect(prismaServiceMock.exercise.deleteMany).toHaveBeenCalledTimes(1);

    expect(prismaServiceMock.exercise.deleteMany).toHaveBeenCalledWith({
      where: {
        profileId,
        id,
      },
    });
  });

  it('should throw an error if the exercise does not exist for a profile', async () => {
    const profileId = 'profile-id';
    const exerciseId = 'exercise-123';
    const expectedResult = { count: 0 };

    prismaServiceMock.exercise.deleteMany.mockResolvedValue(expectedResult);

    await expect(service.delete(profileId, exerciseId)).rejects.toThrow(
      'Exercise not found or not authorized',
    );

    expect(prismaServiceMock.exercise.deleteMany).toHaveBeenCalledWith({
      where: {
        profileId,
        id: exerciseId,
      },
    });
  });

  describe('update', () => {
    const profileId = 'profile-id';
    const exerciseId = 'exercise-123';

    const expectedExercise = {
      id: exerciseId,
      profileId,
      title: 'Deadlift',
      metrics: ['WEIGHT', 'REPS'],
    };

    it('should update an exercise for a profile', async () => {
      const dto = {
        title: 'Deadlift',
        metrics: ['WEIGHT', 'REPS'],
      } satisfies UpdateExerciseDto;

      prismaServiceMock.exercise.updateMany.mockResolvedValue({
        count: 1,
      });

      prismaServiceMock.exercise.findUnique.mockResolvedValue(expectedExercise);

      await expect(service.update(profileId, exerciseId, dto)).resolves.toEqual(
        expectedExercise,
      );

      expect(prismaServiceMock.exercise.updateMany).toHaveBeenCalledTimes(1);

      expect(prismaServiceMock.exercise.updateMany).toHaveBeenCalledWith({
        where: {
          id: exerciseId,
          profileId,
        },
        data: {
          title: 'Deadlift',
          metrics: ['WEIGHT', 'REPS'],
        },
      });

      expect(prismaServiceMock.exercise.findUnique).toHaveBeenCalledWith({
        where: {
          id: exerciseId,
          profileId,
        },
      });
    });

    it('should update only the provided fields', async () => {
      const dto = {
        title: 'Romanian Deadlift',
      } satisfies UpdateExerciseDto;

      const updatedExercise = {
        ...expectedExercise,
        title: 'Romanian Deadlift',
      };

      prismaServiceMock.exercise.updateMany.mockResolvedValue({
        count: 1,
      });

      prismaServiceMock.exercise.findUnique.mockResolvedValue(updatedExercise);

      await expect(service.update(profileId, exerciseId, dto)).resolves.toEqual(
        updatedExercise,
      );

      expect(prismaServiceMock.exercise.updateMany).toHaveBeenCalledWith({
        where: {
          id: exerciseId,
          profileId,
        },
        data: {
          title: 'Romanian Deadlift',
        },
      });
    });

    it('should trim the exercise title before updating', async () => {
      const dto = {
        title: '  Deadlift  ',
      } satisfies UpdateExerciseDto;

      prismaServiceMock.exercise.updateMany.mockResolvedValue({
        count: 1,
      });

      prismaServiceMock.exercise.findUnique.mockResolvedValue(expectedExercise);

      await service.update(profileId, exerciseId, dto);

      expect(prismaServiceMock.exercise.updateMany).toHaveBeenCalledWith({
        where: {
          id: exerciseId,
          profileId,
        },
        data: {
          title: 'Deadlift',
        },
      });
    });

    it('should throw NotFoundException if the exercise does not exist or is not authorized', async () => {
      const dto = {
        title: 'Deadlift',
      } satisfies UpdateExerciseDto;

      prismaServiceMock.exercise.updateMany.mockResolvedValue({
        count: 0,
      });

      await expect(service.update(profileId, exerciseId, dto)).rejects.toThrow(
        NotFoundException,
      );

      expect(prismaServiceMock.exercise.findUnique).not.toHaveBeenCalled();
    });

    it('should throw ConflictException if the exercise title already exists', async () => {
      const dto = {
        title: 'Squat',
      } satisfies UpdateExerciseDto;

      const prismaError = new Prisma.PrismaClientKnownRequestError(
        'Unique constraint failed',
        {
          code: 'P2002',
          clientVersion: '7.10.1',
        },
      );

      prismaServiceMock.exercise.updateMany.mockRejectedValue(prismaError);

      await expect(service.update(profileId, exerciseId, dto)).rejects.toThrow(
        ConflictException,
      );

      expect(prismaServiceMock.exercise.findUnique).not.toHaveBeenCalled();
    });
  });
  describe('findAll', () => {
    const profileId = 'profile-id';

    describe('without search', () => {
      it('should return the first page of exercises with more results available', async () => {
        const take = 2;

        const expectedExercises = [
          { id: 'exercise-123', profileId, title: 'Deadlift' },
          { id: 'exercise-456', profileId, title: 'Squat' },
        ];

        prismaServiceMock.exercise.findMany.mockResolvedValue([
          ...expectedExercises,
          { id: 'exercise-789', profileId, title: 'Thruster' },
        ]);

        prismaServiceMock.exercise.count
          .mockResolvedValueOnce(3)
          .mockResolvedValueOnce(3);

        await expect(service.findAll(profileId, { take })).resolves.toEqual({
          data: expectedExercises,
          total: 3,
          totalCount: 3,
          nextCursor: 'exercise-456',
          hasMore: true,
        });

        expect(prismaServiceMock.exercise.findMany).toHaveBeenCalledWith({
          where: {
            AND: [{ profileId }, {}],
          },
          orderBy: [{ title: 'asc' }, { id: 'asc' }],
          take: take + 1,
        });

        expect(prismaServiceMock.exercise.count).toHaveBeenNthCalledWith(1, {
          where: { profileId },
        });

        expect(prismaServiceMock.exercise.count).toHaveBeenNthCalledWith(2, {
          where: { profileId },
        });
      });

      it('should return the next page of exercises', async () => {
        const take = 2;
        const cursor = 'exercise-123';
        const createdAt = new Date('2026-01-01T10:00:00.000Z');

        const cursorExercise = {
          id: cursor,
          title: 'Deadlift',
          createdAt,
        };

        const expectedExercises = [
          { id: 'exercise-456', profileId, title: 'Squat' },
          { id: 'exercise-789', profileId, title: 'Thruster' },
        ];

        prismaServiceMock.exercise.findFirst.mockResolvedValue(cursorExercise);

        prismaServiceMock.exercise.findMany.mockResolvedValue([
          ...expectedExercises,
          { id: 'exercise-999', profileId, title: 'Wall Ball' },
        ]);

        prismaServiceMock.exercise.count
          .mockResolvedValueOnce(10)
          .mockResolvedValueOnce(10);

        await expect(
          service.findAll(profileId, { cursor, take }),
        ).resolves.toEqual({
          data: expectedExercises,
          total: 10,
          totalCount: 10,
          nextCursor: 'exercise-789',
          hasMore: true,
        });

        expect(prismaServiceMock.exercise.findFirst).toHaveBeenCalledWith({
          where: {
            id: cursor,
            profileId,
          },
          select: {
            id: true,
            title: true,
            createdAt: true,
          },
        });

        expect(prismaServiceMock.exercise.findMany).toHaveBeenCalledWith({
          where: {
            AND: [
              { profileId },
              {
                OR: [
                  { title: { gt: 'Deadlift' } },
                  {
                    title: 'Deadlift',
                    id: { gt: cursor },
                  },
                ],
              },
            ],
          },
          orderBy: [{ title: 'asc' }, { id: 'asc' }],
          take: take + 1,
        });
      });

      it('should throw NotFoundException if cursor does not exist', async () => {
        const cursor = 'invalid-cursor';

        prismaServiceMock.exercise.findFirst.mockResolvedValue(null);

        await expect(service.findAll(profileId, { cursor })).rejects.toThrow(
          NotFoundException,
        );

        expect(prismaServiceMock.exercise.findMany).not.toHaveBeenCalled();
        expect(prismaServiceMock.exercise.count).not.toHaveBeenCalled();
      });

      it('should return an empty page if the profile has no exercises', async () => {
        prismaServiceMock.exercise.findMany.mockResolvedValue([]);

        prismaServiceMock.exercise.count
          .mockResolvedValueOnce(0)
          .mockResolvedValueOnce(0);

        await expect(service.findAll(profileId, {})).resolves.toEqual({
          data: [],
          total: 0,
          totalCount: 0,
          nextCursor: null,
          hasMore: false,
        });

        expect(prismaServiceMock.exercise.findMany).toHaveBeenCalledWith(
          expect.objectContaining({
            where: {
              AND: [{ profileId }, {}],
            },
          }),
        );
      });

      it('should return the last page of exercises', async () => {
        const take = 2;

        const expectedExercises = [
          { id: 'exercise-123', profileId, title: 'Deadlift' },
          { id: 'exercise-456', profileId, title: 'Squat' },
        ];

        prismaServiceMock.exercise.findMany.mockResolvedValue(
          expectedExercises,
        );

        prismaServiceMock.exercise.count
          .mockResolvedValueOnce(2)
          .mockResolvedValueOnce(2);

        await expect(service.findAll(profileId, { take })).resolves.toEqual({
          data: expectedExercises,
          total: 2,
          totalCount: 2,
          nextCursor: null,
          hasMore: false,
        });

        expect(prismaServiceMock.exercise.findMany).toHaveBeenCalledWith({
          where: {
            AND: [{ profileId }, {}],
          },
          orderBy: [{ title: 'asc' }, { id: 'asc' }],
          take: take + 1,
        });
      });

      it.each([
        {
          sortBy: 'name-asc',
          orderBy: [{ title: 'asc' }, { id: 'asc' }],
          cursorFilter: {
            OR: [
              { title: { gt: 'Deadlift' } },
              { title: 'Deadlift', id: { gt: 'exercise-123' } },
            ],
          },
        },
        {
          sortBy: 'name-desc',
          orderBy: [{ title: 'desc' }, { id: 'asc' }],
          cursorFilter: {
            OR: [
              { title: { lt: 'Deadlift' } },
              { title: 'Deadlift', id: { gt: 'exercise-123' } },
            ],
          },
        },
        {
          sortBy: 'date-asc',
          orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
          cursorFilter: {
            OR: [
              { createdAt: { gt: new Date('2026-01-01T10:00:00.000Z') } },
              {
                createdAt: new Date('2026-01-01T10:00:00.000Z'),
                id: { gt: 'exercise-123' },
              },
            ],
          },
        },
        {
          sortBy: 'date-desc',
          orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
          cursorFilter: {
            OR: [
              { createdAt: { lt: new Date('2026-01-01T10:00:00.000Z') } },
              {
                createdAt: new Date('2026-01-01T10:00:00.000Z'),
                id: { gt: 'exercise-123' },
              },
            ],
          },
        },
      ] satisfies {
        sortBy: ExerciseSortValue;
        orderBy: Prisma.ExerciseOrderByWithRelationInput[];
        cursorFilter: Prisma.ExerciseWhereInput;
      }[])(
        'should apply the $sortBy sorting and cursor filter',
        async ({ sortBy, orderBy, cursorFilter }) => {
          const cursor = 'exercise-123';
          const createdAt = new Date('2026-01-01T10:00:00.000Z');

          prismaServiceMock.exercise.findFirst.mockResolvedValue({
            id: cursor,
            title: 'Deadlift',
            createdAt,
          });

          prismaServiceMock.exercise.findMany.mockResolvedValue([]);

          prismaServiceMock.exercise.count
            .mockResolvedValueOnce(0)
            .mockResolvedValueOnce(0);

          await service.findAll(profileId, { cursor, sortBy });

          expect(prismaServiceMock.exercise.findMany).toHaveBeenCalledWith({
            where: {
              AND: [{ profileId }, cursorFilter],
            },
            orderBy,
            take: DEFAULT_TAKE + 1,
          });
        },
      );
    });

    describe('with search', () => {
      it('should return exercises matching the search', async () => {
        const search = 'squat';
        const take = 10;

        const expectedExercises = [
          { id: 'exercise-123', profileId, title: 'Back Squat' },
          { id: 'exercise-456', profileId, title: 'Front Squat' },
          { id: 'exercise-789', profileId, title: 'Overhead Squat' },
        ];

        prismaServiceMock.exercise.findMany.mockResolvedValue(
          expectedExercises,
        );

        prismaServiceMock.exercise.count
          .mockResolvedValueOnce(3)
          .mockResolvedValueOnce(10);

        await expect(
          service.findAll(profileId, { search, take }),
        ).resolves.toEqual({
          data: expectedExercises,
          total: 3,
          totalCount: 10,
          nextCursor: null,
          hasMore: false,
        });

        expect(prismaServiceMock.exercise.findMany).toHaveBeenCalledWith({
          where: {
            AND: [
              {
                profileId,
                title: {
                  contains: search,
                  mode: 'insensitive',
                },
              },
              {},
            ],
          },
          orderBy: [{ title: 'asc' }, { id: 'asc' }],
          take: take + 1,
        });

        expect(prismaServiceMock.exercise.count).toHaveBeenNthCalledWith(1, {
          where: {
            profileId,
            title: {
              contains: search,
              mode: 'insensitive',
            },
          },
        });

        expect(prismaServiceMock.exercise.count).toHaveBeenNthCalledWith(2, {
          where: { profileId },
        });
      });

      it('should search exercises regardless of the case', async () => {
        const search = 'SQUAT';

        const expectedExercises = [
          { id: 'exercise-123', profileId, title: 'Back Squat' },
        ];

        prismaServiceMock.exercise.findMany.mockResolvedValue(
          expectedExercises,
        );

        prismaServiceMock.exercise.count
          .mockResolvedValueOnce(1)
          .mockResolvedValueOnce(5);

        await expect(service.findAll(profileId, { search })).resolves.toEqual({
          data: expectedExercises,
          total: 1,
          totalCount: 5,
          nextCursor: null,
          hasMore: false,
        });

        expect(prismaServiceMock.exercise.findMany).toHaveBeenCalledWith(
          expect.objectContaining({
            where: {
              AND: [
                {
                  profileId,
                  title: {
                    contains: 'SQUAT',
                    mode: 'insensitive',
                  },
                },
                {},
              ],
            },
          }),
        );
      });

      it('should return an empty page when no exercise matches the search', async () => {
        const search = 'unknown';

        prismaServiceMock.exercise.findMany.mockResolvedValue([]);

        prismaServiceMock.exercise.count
          .mockResolvedValueOnce(0)
          .mockResolvedValueOnce(10);

        await expect(service.findAll(profileId, { search })).resolves.toEqual({
          data: [],
          total: 0,
          totalCount: 10,
          nextCursor: null,
          hasMore: false,
        });

        expect(prismaServiceMock.exercise.findMany).toHaveBeenCalledWith(
          expect.objectContaining({
            where: {
              AND: [
                {
                  profileId,
                  title: {
                    contains: search,
                    mode: 'insensitive',
                  },
                },
                {},
              ],
            },
          }),
        );

        expect(prismaServiceMock.exercise.count).toHaveBeenNthCalledWith(1, {
          where: {
            profileId,
            title: {
              contains: search,
              mode: 'insensitive',
            },
          },
        });

        expect(prismaServiceMock.exercise.count).toHaveBeenNthCalledWith(2, {
          where: { profileId },
        });
      });

      it('should return the first page of matching exercises with more results available', async () => {
        const search = 'squat';
        const take = 2;

        const expectedExercises = [
          { id: 'exercise-123', profileId, title: 'Back Squat' },
          { id: 'exercise-456', profileId, title: 'Front Squat' },
        ];

        prismaServiceMock.exercise.findMany.mockResolvedValue([
          ...expectedExercises,
          { id: 'exercise-789', profileId, title: 'Overhead Squat' },
        ]);

        prismaServiceMock.exercise.count
          .mockResolvedValueOnce(3)
          .mockResolvedValueOnce(10);

        await expect(
          service.findAll(profileId, { search, take }),
        ).resolves.toEqual({
          data: expectedExercises,
          total: 3,
          totalCount: 10,
          nextCursor: 'exercise-456',
          hasMore: true,
        });

        expect(prismaServiceMock.exercise.findMany).toHaveBeenCalledWith({
          where: {
            AND: [
              {
                profileId,
                title: {
                  contains: search,
                  mode: 'insensitive',
                },
              },
              {},
            ],
          },
          orderBy: [{ title: 'asc' }, { id: 'asc' }],
          take: take + 1,
        });
      });

      it('should return the next page of matching exercises', async () => {
        const search = 'squat';
        const take = 2;
        const cursor = 'exercise-123';
        const createdAt = new Date('2026-01-01T10:00:00.000Z');

        prismaServiceMock.exercise.findFirst.mockResolvedValue({
          id: cursor,
          title: 'Back Squat',
          createdAt,
        });

        const expectedExercises = [
          { id: 'exercise-456', profileId, title: 'Front Squat' },
          { id: 'exercise-789', profileId, title: 'Overhead Squat' },
        ];

        prismaServiceMock.exercise.findMany.mockResolvedValue(
          expectedExercises,
        );

        prismaServiceMock.exercise.count
          .mockResolvedValueOnce(4)
          .mockResolvedValueOnce(10);

        await expect(
          service.findAll(profileId, { search, cursor, take }),
        ).resolves.toEqual({
          data: expectedExercises,
          total: 4,
          totalCount: 10,
          nextCursor: null,
          hasMore: false,
        });

        expect(prismaServiceMock.exercise.findFirst).toHaveBeenCalledWith({
          where: {
            id: cursor,
            profileId,
          },
          select: {
            id: true,
            title: true,
            createdAt: true,
          },
        });

        expect(prismaServiceMock.exercise.findMany).toHaveBeenCalledWith({
          where: {
            AND: [
              {
                profileId,
                title: {
                  contains: search,
                  mode: 'insensitive',
                },
              },
              {
                OR: [
                  { title: { gt: 'Back Squat' } },
                  {
                    title: 'Back Squat',
                    id: { gt: cursor },
                  },
                ],
              },
            ],
          },
          orderBy: [{ title: 'asc' }, { id: 'asc' }],
          take: take + 1,
        });
      });

      it('should return all exercises when the search is an empty string', async () => {
        const search = '';
        const take = 10;

        const expectedExercises = [
          { id: 'exercise-123', profileId, title: 'Deadlift' },
          { id: 'exercise-456', profileId, title: 'Squat' },
        ];

        prismaServiceMock.exercise.findMany.mockResolvedValue(
          expectedExercises,
        );

        prismaServiceMock.exercise.count
          .mockResolvedValueOnce(2)
          .mockResolvedValueOnce(2);

        await expect(
          service.findAll(profileId, { search, take }),
        ).resolves.toEqual({
          data: expectedExercises,
          total: 2,
          totalCount: 2,
          nextCursor: null,
          hasMore: false,
        });

        expect(prismaServiceMock.exercise.findMany).toHaveBeenCalledWith({
          where: {
            AND: [{ profileId }, {}],
          },
          orderBy: [{ title: 'asc' }, { id: 'asc' }],
          take: take + 1,
        });
      });

      it('should throw NotFoundException if cursor does not exist with search', async () => {
        const search = 'squat';
        const cursor = 'invalid-cursor';

        prismaServiceMock.exercise.findFirst.mockResolvedValue(null);

        await expect(
          service.findAll(profileId, { search, cursor }),
        ).rejects.toThrow(NotFoundException);

        expect(prismaServiceMock.exercise.findMany).not.toHaveBeenCalled();
        expect(prismaServiceMock.exercise.count).not.toHaveBeenCalled();
      });
    });

    describe('with metrics', () => {
      it('should return exercises matching all selected metrics', async () => {
        const metrics = ['WEIGHT', 'REPS'] as const;
        const take = 10;

        const expectedExercises = [
          {
            id: 'exercise-123',
            profileId,
            title: 'Deadlift',
            metrics: ['WEIGHT', 'REPS'],
          },
        ];

        prismaServiceMock.exercise.findMany.mockResolvedValue(
          expectedExercises,
        );

        prismaServiceMock.exercise.count
          .mockResolvedValueOnce(1)
          .mockResolvedValueOnce(5);

        await expect(
          service.findAll(profileId, { metrics: [...metrics], take }),
        ).resolves.toEqual({
          data: expectedExercises,
          total: 1,
          totalCount: 5,
          nextCursor: null,
          hasMore: false,
        });

        expect(prismaServiceMock.exercise.findMany).toHaveBeenCalledWith({
          where: {
            AND: [
              {
                profileId,
                metrics: {
                  hasEvery: [...metrics],
                },
              },
              {},
            ],
          },
          orderBy: [{ title: 'asc' }, { id: 'asc' }],
          take: take + 1,
        });

        expect(prismaServiceMock.exercise.count).toHaveBeenNthCalledWith(1, {
          where: {
            profileId,
            metrics: {
              hasEvery: [...metrics],
            },
          },
        });

        expect(prismaServiceMock.exercise.count).toHaveBeenNthCalledWith(2, {
          where: { profileId },
        });
      });

      it('should apply metrics filter with search', async () => {
        const search = 'squat';
        const metrics = ['WEIGHT', 'REPS'] as const;

        prismaServiceMock.exercise.findMany.mockResolvedValue([]);

        prismaServiceMock.exercise.count
          .mockResolvedValueOnce(0)
          .mockResolvedValueOnce(5);

        await service.findAll(profileId, {
          search,
          metrics: [...metrics],
        });

        expect(prismaServiceMock.exercise.findMany).toHaveBeenCalledWith({
          where: {
            AND: [
              {
                profileId,
                title: {
                  contains: search,
                  mode: 'insensitive',
                },
                metrics: {
                  hasEvery: [...metrics],
                },
              },
              {},
            ],
          },
          orderBy: [{ title: 'asc' }, { id: 'asc' }],
          take: DEFAULT_TAKE + 1,
        });

        expect(prismaServiceMock.exercise.count).toHaveBeenNthCalledWith(1, {
          where: {
            profileId,
            title: {
              contains: search,
              mode: 'insensitive',
            },
            metrics: {
              hasEvery: [...metrics],
            },
          },
        });

        expect(prismaServiceMock.exercise.count).toHaveBeenNthCalledWith(2, {
          where: { profileId },
        });
      });

      it('should apply metrics filter with cursor pagination', async () => {
        const cursor = 'exercise-123';
        const metrics = ['WEIGHT'] as const;

        prismaServiceMock.exercise.findFirst.mockResolvedValue({
          id: cursor,
          title: 'Deadlift',
          createdAt: new Date('2026-01-01T10:00:00.000Z'),
        });

        prismaServiceMock.exercise.findMany.mockResolvedValue([]);

        prismaServiceMock.exercise.count
          .mockResolvedValueOnce(0)
          .mockResolvedValueOnce(5);

        await service.findAll(profileId, {
          cursor,
          metrics: [...metrics],
        });

        expect(prismaServiceMock.exercise.findMany).toHaveBeenCalledWith({
          where: {
            AND: [
              {
                profileId,
                metrics: {
                  hasEvery: [...metrics],
                },
              },
              {
                OR: [
                  { title: { gt: 'Deadlift' } },
                  {
                    title: 'Deadlift',
                    id: { gt: cursor },
                  },
                ],
              },
            ],
          },
          orderBy: [{ title: 'asc' }, { id: 'asc' }],
          take: DEFAULT_TAKE + 1,
        });
      });
    });
  });
});
