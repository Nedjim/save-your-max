
import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateExercisesDto } from '../dto/create-exercise.dto';
import { ExercisesService } from '../exercises.service';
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
      prCalculations: ['CHARGE'],
    } satisfies CreateExercisesDto;

    const expectedExercise = {
      profileId,
      id,
      prCalculations: ['CHARGE'],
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

  describe('findAll', () => {
    it('should return the first page of exercises with more results available', async () => {
      const profileId = 'profile-id';
      const take = 2;

      const expectedExercises = [
        { id: 'exercise-123', profileId, title: 'Deadlift' },
        { id: 'exercise-456', profileId, title: 'Squat' },
      ];

      prismaServiceMock.exercise.findMany.mockResolvedValue([
        ...expectedExercises,
        { id: 'exercise-789', profileId, title: 'Thruster' },
      ]);

      prismaServiceMock.exercise.count.mockResolvedValue(3);

      await expect(
        service.findAll(profileId, { take }),
      ).resolves.toEqual({
        data: expectedExercises,
        total: 3,
        nextCursor: 'exercise-456',
        hasMore: true,
      });

      expect(prismaServiceMock.exercise.findMany).toHaveBeenCalledWith({
        where: { profileId },
        orderBy: [{ title: 'asc' }, { id: 'asc' }],
        take: take + 1,
      });

      expect(prismaServiceMock.exercise.count).toHaveBeenCalledWith({
        where: { profileId },
      });
    });

    it('should return the next page of exercises', async () => {
      const profileId = 'profile-id';
      const take = 2;
      const cursor = 'exercise-123';

      const cursorExercise = {
        id: cursor,
        title: 'Deadlift',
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

      prismaServiceMock.exercise.count.mockResolvedValue(10);

      await expect(
        service.findAll(profileId, { cursor, take }),
      ).resolves.toEqual({
        data: expectedExercises,
        total: 10,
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
        },
      });

      expect(prismaServiceMock.exercise.findMany).toHaveBeenCalledWith({
        where: {
          profileId,
          OR: [
            { title: { gt: 'Deadlift' } },
            {
              title: 'Deadlift',
              id: { gt: cursor },
            },
          ],
        },
        orderBy: [{ title: 'asc' }, { id: 'asc' }],
        take: take + 1,
      });
    });

    it('should throw NotFoundException if cursor does not exist', async () => {
      const profileId = 'profile-id';
      const cursor = 'invalid-cursor';

      prismaServiceMock.exercise.findFirst.mockResolvedValue(null);

      await expect(
        service.findAll(profileId, { cursor }),
      ).rejects.toThrow(NotFoundException);

      expect(prismaServiceMock.exercise.findMany).not.toHaveBeenCalled();
      expect(prismaServiceMock.exercise.count).not.toHaveBeenCalled();
    });

    it('should return an empty page if the profile has no exercises', async () => {
      const profileId = 'profile-id';

      prismaServiceMock.exercise.findMany.mockResolvedValue([]);
      prismaServiceMock.exercise.count.mockResolvedValue(0);

      await expect(
        service.findAll(profileId, {}),
      ).resolves.toEqual({
        data: [],
        total: 0,
        nextCursor: null,
        hasMore: false,
      });
    });

    it('should return the last page of exercises', async () => {
      const profileId = 'profile-id';
      const take = 2;

      const expectedExercises = [
        { id: 'exercise-123', profileId, title: 'Deadlift' },
        { id: 'exercise-456', profileId, title: 'Squat' },
      ];

      prismaServiceMock.exercise.findMany.mockResolvedValue(
        expectedExercises,
      );

      prismaServiceMock.exercise.count.mockResolvedValue(2);

      await expect(
        service.findAll(profileId, { take }),
      ).resolves.toEqual({
        data: expectedExercises,
        total: 2,
        nextCursor: null,
        hasMore: false,
      });

      expect(prismaServiceMock.exercise.findMany).toHaveBeenCalledWith({
        where: { profileId },
        orderBy: [{ title: 'asc' }, { id: 'asc' }],
        take: take + 1,
      });
    });
  });
});
