import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreatePerformanceDto } from '../dto/create-performance.dto';
import { DEFAULT_TAKE } from '../dto/cursor-pagination.dto';
import { UpdatePerformanceDto } from '../dto/update-performance.dto';
import { PerformancesService } from '../performances.service';

describe('PerformancesService', () => {
  let service: PerformancesService;

  const mockPrismaService = {
    exercise: {
      findUnique: jest.fn(),
    },
    performance: {
      create: jest.fn(),
      updateMany: jest.fn(),
      delete: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      findFirst: jest.fn(),
      count: jest.fn(),
    },
  };

  const exerciseId = 'exercise-123';
  const performanceId = 'performance-123';

  const mockExercise = {
    id: exerciseId,
    title: 'Bench Press',
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PerformancesService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<PerformancesService>(PerformancesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a performance associated with an existing exercise', async () => {
    const date = new Date('2026-11-27T10:00:00.000Z');

    const dto: CreatePerformanceDto = {
      weight: 100,
      reps: 10,
      date,
    };

    const expectedResult = {
      id: performanceId,
      weight: 100,
      reps: 10,
      date,
      exerciseId,
    };

    mockPrismaService.exercise.findUnique.mockResolvedValue(mockExercise);
    mockPrismaService.performance.create.mockResolvedValue(expectedResult);

    const result = await service.create(exerciseId, dto);

    expect(mockPrismaService.exercise.findUnique).toHaveBeenCalledWith({
      where: { id: exerciseId },
    });

    expect(mockPrismaService.performance.create).toHaveBeenCalledWith({
      data: {
        weight: 100,
        reps: 10,
        date,
        exercise: {
          connect: { id: exerciseId },
        },
      },
    });

    expect(result).toEqual(expectedResult);
  });

  it('should create a performance without a date', async () => {
    const dto: CreatePerformanceDto = {
      weight: 100,
      reps: 10,
    };

    const expectedResult = {
      id: performanceId,
      weight: 100,
      reps: 10,
      exerciseId,
    };

    mockPrismaService.exercise.findUnique.mockResolvedValue(mockExercise);
    mockPrismaService.performance.create.mockResolvedValue(expectedResult);

    const result = await service.create(exerciseId, dto);

    expect(mockPrismaService.performance.create).toHaveBeenCalledWith({
      data: {
        weight: 100,
        reps: 10,
        date: undefined,
        exercise: {
          connect: { id: exerciseId },
        },
      },
    });

    expect(result).toEqual(expectedResult);
  });

  it('should throw NotFoundException when the exercise does not exist', async () => {
    mockPrismaService.exercise.findUnique.mockResolvedValue(null);

    await expect(
      service.create(exerciseId, {
        weight: 100,
        reps: 10,
      }),
    ).rejects.toThrow(
      new NotFoundException(`Exercise with id ${exerciseId} not found`),
    );

    expect(mockPrismaService.performance.create).not.toHaveBeenCalled();
  });

  it('should update a performance', async () => {
    const dto: UpdatePerformanceDto = {
      weight: 120,
      reps: 8,
    };

    const existingPerformance = {
      id: performanceId,
      weight: 100,
      reps: 10,
      duration: null,
      distance: null,
    };

    const expectedResult = {
      ...existingPerformance,
      ...dto,
    };

    mockPrismaService.performance.findFirst.mockResolvedValue(
      existingPerformance,
    );

    mockPrismaService.performance.update.mockResolvedValue(expectedResult);

    const result = await service.update(performanceId, dto);

    expect(mockPrismaService.performance.findFirst).toHaveBeenCalledWith({
      where: {
        id: performanceId,
      },
    });

    expect(mockPrismaService.performance.update).toHaveBeenCalledWith({
      where: {
        id: performanceId,
      },
      data: { ...dto },
    });

    expect(result).toEqual(expectedResult);
  });

  it('should throw an error when the performance does not exist', async () => {
    mockPrismaService.performance.findFirst.mockResolvedValue(null);

    await expect(
      service.update(performanceId, { weight: 120 }),
    ).rejects.toThrow('Performance not found or not authorized');

    expect(mockPrismaService.performance.update).not.toHaveBeenCalled();
  });

  it('should delete a performance', async () => {
    const expectedResult = {
      id: performanceId,
      weight: 100,
      reps: 10,
    };

    mockPrismaService.performance.delete.mockResolvedValue(expectedResult);

    const result = await service.delete(performanceId);

    expect(mockPrismaService.performance.delete).toHaveBeenCalledTimes(1);

    expect(mockPrismaService.performance.delete).toHaveBeenCalledWith({
      where: {
        id: performanceId,
      },
    });

    expect(result).toEqual(expectedResult);
  });

  it('should propagate an error when Prisma cannot find the performance', async () => {
    const prismaError = new Error('Record to delete does not exist');

    mockPrismaService.performance.delete.mockRejectedValue(prismaError);

    await expect(service.delete(performanceId)).rejects.toThrow(prismaError);
  });

  describe('findAll', () => {
    const expectedPerformances = [
      {
        id: 'performance-2',
        weight: 120,
        reps: 8,
        exerciseId,
        date: new Date('2026-11-27T10:00:00.000Z'),
      },
      {
        id: 'performance-1',
        weight: 100,
        reps: 10,
        exerciseId,
        date: new Date('2026-11-20T10:00:00.000Z'),
      },
    ];

    beforeEach(() => {
      mockPrismaService.exercise.findUnique.mockResolvedValue(mockExercise);
    });

    it('should return the first page of performances and total count', async () => {
      mockPrismaService.performance.findMany.mockResolvedValue(
        expectedPerformances,
      );
      mockPrismaService.performance.count.mockResolvedValue(2);

      const result = await service.findAll(exerciseId, { take: 10 });

      expect(mockPrismaService.exercise.findUnique).toHaveBeenCalledWith({
        where: { id: exerciseId },
      });

      expect(mockPrismaService.performance.findMany).toHaveBeenCalledWith({
        where: { exerciseId },
        orderBy: [{ date: 'desc' }, { id: 'desc' }],
        take: 11,
      });

      expect(mockPrismaService.performance.count).toHaveBeenCalledWith({
        where: { exerciseId },
      });

      expect(result).toEqual({
        data: expectedPerformances,
        total: 2,
        nextCursor: null,
        hasMore: false,
      });
    });

    it('should return an empty array and zero total when the exercise has no performances', async () => {
      mockPrismaService.performance.findMany.mockResolvedValue([]);
      mockPrismaService.performance.count.mockResolvedValue(0);

      const result = await service.findAll(exerciseId, { take: 10 });

      expect(result).toEqual({
        data: [],
        total: 0,
        nextCursor: null,
        hasMore: false,
      });
    });

    it('should return nextCursor when more performances are available', async () => {
      const performances = [
        ...expectedPerformances,
        {
          id: 'performance-3',
          weight: 90,
          reps: 12,
          exerciseId,
          date: new Date('2026-11-15T10:00:00.000Z'),
        },
      ];

      mockPrismaService.performance.findMany.mockResolvedValue(performances);
      mockPrismaService.performance.count.mockResolvedValue(3);

      const result = await service.findAll(exerciseId, { take: 2 });

      expect(mockPrismaService.performance.findMany).toHaveBeenCalledWith({
        where: { exerciseId },
        orderBy: [{ date: 'desc' }, { id: 'desc' }],
        take: 3,
      });

      expect(result).toEqual({
        data: performances.slice(0, 2),
        total: 3,
        nextCursor: 'performance-1',
        hasMore: true,
      });
    });

    it('should return the next page using the cursor', async () => {
      const cursorDate = new Date('2026-11-20T10:00:00.000Z');

      mockPrismaService.performance.findFirst.mockResolvedValue({
        id: performanceId,
        date: cursorDate,
      });

      mockPrismaService.performance.findMany.mockResolvedValue([
        {
          id: 'performance-3',
          weight: 90,
          reps: 12,
          exerciseId,
          date: new Date('2026-11-15T10:00:00.000Z'),
        },
      ]);

      mockPrismaService.performance.count.mockResolvedValue(3);

      const result = await service.findAll(exerciseId, {
        cursor: performanceId,
        take: 10,
      });

      expect(mockPrismaService.performance.findFirst).toHaveBeenCalledWith({
        where: {
          id: performanceId,
          exerciseId,
        },
        select: {
          id: true,
          date: true,
        },
      });

      expect(mockPrismaService.performance.findMany).toHaveBeenCalledWith({
        where: {
          exerciseId,
          OR: [
            { date: { lt: cursorDate } },
            {
              date: cursorDate,
              id: { lt: performanceId },
            },
          ],
        },
        orderBy: [{ date: 'desc' }, { id: 'desc' }],
        take: 11,
      });

      expect(result).toEqual({
        data: [
          {
            id: 'performance-3',
            weight: 90,
            reps: 12,
            exerciseId,
            date: new Date('2026-11-15T10:00:00.000Z'),
          },
        ],
        total: 3,
        nextCursor: null,
        hasMore: false,
      });
    });

    it('should throw NotFoundException when the cursor does not exist', async () => {
      mockPrismaService.performance.findFirst.mockResolvedValue(null);

      await expect(
        service.findAll(exerciseId, {
          cursor: 'invalid-cursor',
          take: 10,
        }),
      ).rejects.toThrow(new NotFoundException('Cursor not found'));

      expect(mockPrismaService.performance.findMany).not.toHaveBeenCalled();
      expect(mockPrismaService.performance.count).not.toHaveBeenCalled();
    });

    it('should use the default take when not provided', async () => {
      mockPrismaService.performance.findMany.mockResolvedValue([]);
      mockPrismaService.performance.count.mockResolvedValue(0);

      await service.findAll(exerciseId, { take: DEFAULT_TAKE + 1 });

      expect(mockPrismaService.performance.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          take: expect.any(Number),
        }),
      );
    });

    it('should throw NotFoundException when the exercise does not exist', async () => {
      mockPrismaService.exercise.findUnique.mockResolvedValue(null);

      await expect(service.findAll(exerciseId, { take: 10 })).rejects.toThrow(
        new NotFoundException(`Exercise with id ${exerciseId} not found`),
      );

      expect(mockPrismaService.performance.findMany).not.toHaveBeenCalled();
      expect(mockPrismaService.performance.count).not.toHaveBeenCalled();
    });
  });
});
