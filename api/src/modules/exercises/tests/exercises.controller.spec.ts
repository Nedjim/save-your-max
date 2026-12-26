import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateExercisesDto } from '../dto/create-exercise.dto';
import { ExercisesService } from '../exercises.service';

describe('ExercisesService', () => {
  let service: ExercisesService;

  const mockPrismaService = {
    exercise: {
      create: jest.fn(),
      deleteMany: jest.fn(),
      findMany: jest.fn(),
      findFirst: jest.fn(),
      count: jest.fn(),
    },
  };

  const profileId = 'profile-123';
  const take = 2;

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ExercisesService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<ExercisesService>(ExercisesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create an exercise associated with the profile', async () => {
    const dto: CreateExercisesDto = {
      title: 'Bench Press',
      prCalculations: ['DISTANCE'],
    };

    const expectedResult = {
      id: 'exercise-123',
      title: 'Bench Press',
      profileId,
      prCalculations: ['DISTANCE'],
    };

    mockPrismaService.exercise.create.mockResolvedValue(expectedResult);

    const result = await service.create(profileId, dto);

    expect(mockPrismaService.exercise.create).toHaveBeenCalledTimes(1);
    expect(mockPrismaService.exercise.create).toHaveBeenCalledWith({
      data: {
        title: 'Bench Press',
        prCalculations: ['DISTANCE'],
        profile: {
          connect: { id: profileId },
        },
      },
    });

    expect(result).toEqual(expectedResult);
  });

  it('should delete an exercise belonging to the profile', async () => {
    const exerciseId = 'exercise-123';
    const expectedResult = { count: 1 };

    mockPrismaService.exercise.deleteMany.mockResolvedValue(expectedResult);

    const result = await service.delete(profileId, exerciseId);

    expect(mockPrismaService.exercise.deleteMany).toHaveBeenCalledTimes(1);
    expect(mockPrismaService.exercise.deleteMany).toHaveBeenCalledWith({
      where: {
        profileId,
        id: exerciseId,
      },
    });
    expect(result).toEqual(expectedResult);
  });

  it('should throw an error when the exercise does not exist or does not belong to the profile', async () => {
    mockPrismaService.exercise.deleteMany.mockResolvedValue({
      count: 0,
    });

    await expect(service.delete(profileId, 'exercise-123')).rejects.toThrow(
      'Exercise not found or not authorized',
    );

    expect(mockPrismaService.exercise.deleteMany).toHaveBeenCalledWith({
      where: {
        profileId,
        id: 'exercise-123',
      },
    });
  });

  describe('findAll', () => {
    it('should return the first page of exercises', async () => {
      const exercises = [
        { id: 'exercise-1', title: 'Bench Press', profileId },
        { id: 'exercise-2', title: 'Deadlift', profileId },
        { id: 'exercise-3', title: 'Squat', profileId },
      ];

      mockPrismaService.exercise.findMany.mockResolvedValue(exercises);
      mockPrismaService.exercise.count.mockResolvedValue(3);

      const result = await service.findAll(profileId, { take });

      expect(mockPrismaService.exercise.findMany).toHaveBeenCalledWith({
        where: { profileId },
        orderBy: [{ title: 'asc' }, { id: 'asc' }],
        take: take + 1,
      });

      expect(mockPrismaService.exercise.count).toHaveBeenCalledWith({
        where: { profileId },
      });

      expect(result).toEqual({
        data: exercises.slice(0, take),
        total: 3,
        nextCursor: 'exercise-2',
        hasMore: true,
      });
    });

    it('should return the next page of exercises', async () => {
      const cursorExercise = {
        id: 'exercise-2',
        title: 'Deadlift',
      };

      const exercises = [{ id: 'exercise-3', title: 'Squat', profileId }];

      mockPrismaService.exercise.findFirst.mockResolvedValue(cursorExercise);
      mockPrismaService.exercise.findMany.mockResolvedValue(exercises);
      mockPrismaService.exercise.count.mockResolvedValue(3);

      const result = await service.findAll(profileId, {
        cursor: 'exercise-2',
        take,
      });

      expect(mockPrismaService.exercise.findFirst).toHaveBeenCalledWith({
        where: {
          id: 'exercise-2',
          profileId,
        },
        select: {
          id: true,
          title: true,
        },
      });

      expect(mockPrismaService.exercise.findMany).toHaveBeenCalledWith({
        where: {
          profileId,
          OR: [
            { title: { gt: 'Deadlift' } },
            { title: 'Deadlift', id: { gt: 'exercise-2' } },
          ],
        },
        orderBy: [{ title: 'asc' }, { id: 'asc' }],
        take: take + 1,
      });

      expect(result).toEqual({
        data: exercises,
        total: 3,
        nextCursor: null,
        hasMore: false,
      });
    });

    it('should throw an error when the cursor does not belong to the profile', async () => {
      mockPrismaService.exercise.findFirst.mockResolvedValue(null);

      await expect(
        service.findAll(profileId, {
          cursor: 'exercise-999',
          take,
        }),
      ).rejects.toThrow(NotFoundException);

      expect(mockPrismaService.exercise.findMany).not.toHaveBeenCalled();
      expect(mockPrismaService.exercise.count).not.toHaveBeenCalled();
    });

    it('should return an empty page when the profile has no exercises', async () => {
      mockPrismaService.exercise.findMany.mockResolvedValue([]);
      mockPrismaService.exercise.count.mockResolvedValue(0);

      const result = await service.findAll(profileId, { take });

      expect(result).toEqual({
        data: [],
        total: 0,
        nextCursor: null,
        hasMore: false,
      });
    });

    it('should return the last page without a next cursor', async () => {
      const exercises = [{ id: 'exercise-1', title: 'Bench Press', profileId }];

      mockPrismaService.exercise.findMany.mockResolvedValue(exercises);
      mockPrismaService.exercise.count.mockResolvedValue(1);

      const result = await service.findAll(profileId, { take });

      expect(result).toEqual({
        data: exercises,
        total: 1,
        nextCursor: null,
        hasMore: false,
      });
    });
  });
});
