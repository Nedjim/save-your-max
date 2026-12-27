import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { DEFAULT_TAKE } from 'src/common/dto/cursor-pagination.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { SetDto } from '../dto/performance-set.dto';
import { PerformanceDto } from '../dto/performance.dto';
import { UpdatePerformanceDto } from '../dto/update-performance.dto';
import { PerformancesService } from '../performances.service';

describe('PerformancesService', () => {
  let service: PerformancesService;

  const exerciseId = 'exercise-123';
  const performanceId = 'performance-123';
  const setId = 'set-123';
  const secondSetId = 'set-456';

  const mockExercise = {
    id: exerciseId,
    title: 'Bench Press',
  };

  const mockSet = {
    id: setId,
    performanceId,
    weight: 100,
    reps: 10,
    duration: null,
    distance: null,
  };

  const mockSecondSet = {
    id: secondSetId,
    performanceId,
    weight: 80,
    reps: 12,
    duration: null,
    distance: null,
  };

  const mockPerformance = {
    id: performanceId,
    exerciseId,
    date: new Date('2026-11-27T10:00:00.000Z'),
    sets: [mockSet, mockSecondSet],
  };

  const mockTransaction = {
    performance: {
      findUnique: jest.fn(),
      update: jest.fn(),
    },
    performanceSet: {
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      deleteMany: jest.fn(),
    },
  };

  const mockPrismaService = {
    $transaction: jest.fn(),

    exercise: {
      findUnique: jest.fn(),
    },

    performance: {
      create: jest.fn(),
      findUnique: jest.fn(),
      findFirst: jest.fn(),
      findMany: jest.fn(),
      count: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },

    performanceSet: {
      create: jest.fn(),
    },
  };

  beforeEach(async () => {
    jest.resetAllMocks();

    mockPrismaService.$transaction.mockImplementation(
      (callback: (tx: typeof mockTransaction) => Promise<unknown>) =>
        callback(mockTransaction),
    );

    mockPrismaService.exercise.findUnique.mockResolvedValue(mockExercise);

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

  // ---------------------------------------------------------------------------
  // CREATE PERFORMANCE
  // ---------------------------------------------------------------------------

  describe('createPerformance', () => {
    it('should create a performance associated with an existing exercise', async () => {
      const date = new Date('2026-11-27T10:00:00.000Z');

      const dto: PerformanceDto = {
        date,
        sets: [
          {
            weight: 100,
            reps: 10,
          },
        ],
      };

      const expectedResult = {
        id: performanceId,
        exerciseId,
        date,
        sets: [mockSet],
      };

      mockPrismaService.performance.create.mockResolvedValue(expectedResult);

      const result = await service.createPerformance(exerciseId, dto);

      expect(mockPrismaService.exercise.findUnique).toHaveBeenCalledWith({
        where: { id: exerciseId },
        select: { id: true },
      });

      expect(mockPrismaService.performance.create).toHaveBeenCalledWith({
        data: {
          exerciseId,
          date,
          sets: {
            create: dto.sets,
          },
        },
        include: {
          sets: true,
        },
      });

      expect(result).toEqual(expectedResult);
    });

    it('should create a performance without a date', async () => {
      const dto: PerformanceDto = {
        sets: [
          {
            weight: 100,
            reps: 10,
          },
        ],
      };

      const expectedResult = {
        id: performanceId,
        exerciseId,
        date: null,
        sets: [mockSet],
      };

      mockPrismaService.performance.create.mockResolvedValue(expectedResult);

      const result = await service.createPerformance(exerciseId, dto);

      expect(mockPrismaService.performance.create).toHaveBeenCalledWith({
        data: {
          exerciseId,
          date: undefined,
          sets: {
            create: dto.sets,
          },
        },
        include: {
          sets: true,
        },
      });

      expect(result).toEqual(expectedResult);
    });

    it('should create a performance with multiple sets', async () => {
      const dto: PerformanceDto = {
        sets: [
          { weight: 100, reps: 10 },
          { weight: 90, reps: 8 },
          { weight: 80, reps: 6 },
        ],
      };

      const expectedResult = {
        id: performanceId,
        exerciseId,
        date: null,
        sets: [
          mockSet,
          mockSecondSet,
          {
            id: 'set-789',
            performanceId,
            weight: 80,
            reps: 6,
            duration: null,
            distance: null,
          },
        ],
      };

      mockPrismaService.performance.create.mockResolvedValue(expectedResult);

      const result = await service.createPerformance(exerciseId, dto);

      expect(mockPrismaService.performance.create).toHaveBeenCalledWith({
        data: {
          exerciseId,
          date: undefined,
          sets: {
            create: dto.sets,
          },
        },
        include: {
          sets: true,
        },
      });

      expect(result.sets).toHaveLength(3);
      expect(result).toEqual(expectedResult);
    });

    it('should throw NotFoundException when the exercise does not exist', async () => {
      mockPrismaService.exercise.findUnique.mockResolvedValue(null);

      await expect(
        service.createPerformance(exerciseId, {
          sets: [{ weight: 100, reps: 10 }],
        }),
      ).rejects.toThrow(new NotFoundException('Exercise not found'));

      expect(mockPrismaService.performance.create).not.toHaveBeenCalled();
    });

    it('should throw BadRequestException when a set has no measurement', async () => {
      await expect(
        service.createPerformance(exerciseId, {
          sets: [{} as SetDto],
        }),
      ).rejects.toThrow(
        new BadRequestException('At least one measurement is required'),
      );

      expect(mockPrismaService.performance.create).not.toHaveBeenCalled();
    });

    it('should accept zero as a valid measurement', async () => {
      const dto: PerformanceDto = {
        sets: [
          {
            weight: 0,
            reps: 0,
          },
        ],
      };

      mockPrismaService.performance.create.mockResolvedValue({
        ...mockPerformance,
        sets: [{ ...mockSet, weight: 0, reps: 0 }],
      });

      await expect(
        service.createPerformance(exerciseId, dto),
      ).resolves.toBeDefined();
    });
  });

  // ---------------------------------------------------------------------------
  // UPDATE PERFORMANCE
  // ---------------------------------------------------------------------------

  describe('updatePerformance', () => {
    it('should update an existing set', async () => {
      const dto: UpdatePerformanceDto = {
        sets: [
          {
            id: setId,
            weight: 120,
            reps: 8,
          },
          {
            id: secondSetId,
            weight: 90,
            reps: 10,
          },
        ],
      };

      const updatedPerformance = {
        ...mockPerformance,
        sets: [
          { ...mockSet, weight: 120, reps: 8 },
          { ...mockSecondSet, weight: 90, reps: 10 },
        ],
      };

      mockTransaction.performance.findUnique.mockResolvedValue(mockPerformance);

      mockTransaction.performanceSet.update.mockResolvedValue({});
      mockTransaction.performance.update.mockResolvedValue(updatedPerformance);

      const result = await service.updatePerformance(performanceId, dto);

      expect(mockPrismaService.$transaction).toHaveBeenCalled();

      expect(mockTransaction.performance.findUnique).toHaveBeenCalledWith({
        where: { id: performanceId },
        include: { sets: true },
      });

      expect(mockTransaction.performanceSet.update).toHaveBeenCalledTimes(2);

      expect(mockTransaction.performanceSet.update).toHaveBeenCalledWith({
        where: { id: setId },
        data: {
          weight: 120,
          reps: 8,
        },
      });

      expect(mockTransaction.performanceSet.update).toHaveBeenCalledWith({
        where: { id: secondSetId },
        data: {
          weight: 90,
          reps: 10,
        },
      });

      expect(mockTransaction.performance.update).toHaveBeenCalledWith({
        where: { id: performanceId },
        data: {},
        include: { sets: true },
      });

      expect(result).toEqual(updatedPerformance);
    });

    it('should update the performance date without modifying sets', async () => {
      const date = new Date('2026-12-01T10:00:00.000Z');

      const dto: UpdatePerformanceDto = {
        date,
      };

      const updatedPerformance = {
        ...mockPerformance,
        date,
      };

      mockTransaction.performance.findUnique.mockResolvedValue(mockPerformance);

      mockTransaction.performance.update.mockResolvedValue(updatedPerformance);

      const result = await service.updatePerformance(performanceId, dto);

      expect(mockTransaction.performanceSet.update).not.toHaveBeenCalled();
      expect(mockTransaction.performanceSet.create).not.toHaveBeenCalled();
      expect(mockTransaction.performanceSet.deleteMany).not.toHaveBeenCalled();

      expect(mockTransaction.performance.update).toHaveBeenCalledWith({
        where: { id: performanceId },
        data: { date },
        include: { sets: true },
      });

      expect(result).toEqual(updatedPerformance);
    });

    it('should add a new set', async () => {
      const dto: UpdatePerformanceDto = {
        sets: [
          {
            id: setId,
            weight: 100,
            reps: 10,
          },
          {
            weight: 80,
            reps: 8,
          },
        ],
      };

      mockTransaction.performance.findUnique.mockResolvedValue(mockPerformance);

      mockTransaction.performanceSet.update.mockResolvedValue({});
      mockTransaction.performanceSet.create.mockResolvedValue({
        id: 'set-new',
        performanceId,
        weight: 80,
        reps: 8,
      });

      mockTransaction.performance.update.mockResolvedValue({
        ...mockPerformance,
        sets: [
          mockSet,
          mockSecondSet,
          { id: 'set-new', performanceId, weight: 80, reps: 8 },
        ],
      });

      await service.updatePerformance(performanceId, dto);

      expect(mockTransaction.performanceSet.create).toHaveBeenCalledWith({
        data: {
          weight: 80,
          reps: 8,
          performanceId,
        },
      });

      expect(mockTransaction.performanceSet.update).toHaveBeenCalledTimes(1);
    });

    it('should delete sets that are not included in the DTO', async () => {
      const dto: UpdatePerformanceDto = {
        sets: [
          {
            id: setId,
            weight: 100,
            reps: 10,
          },
        ],
      };

      mockTransaction.performance.findUnique.mockResolvedValue(mockPerformance);

      mockTransaction.performanceSet.deleteMany.mockResolvedValue({
        count: 1,
      });

      mockTransaction.performanceSet.update.mockResolvedValue({});
      mockTransaction.performance.update.mockResolvedValue({
        ...mockPerformance,
        sets: [mockSet],
      });

      await service.updatePerformance(performanceId, dto);

      expect(mockTransaction.performanceSet.deleteMany).toHaveBeenCalledWith({
        where: {
          id: { in: [secondSetId] },
          performanceId,
        },
      });
    });

    it('should throw NotFoundException when the performance does not exist', async () => {
      mockTransaction.performance.findUnique.mockResolvedValue(null);

      await expect(
        service.updatePerformance(performanceId, {
          date: new Date(),
        }),
      ).rejects.toThrow('Performance not found or not authorized');

      expect(mockTransaction.performance.update).not.toHaveBeenCalled();
    });

    it('should throw BadRequestException when a set has no measurement', async () => {
      mockTransaction.performance.findUnique.mockResolvedValue(mockPerformance);

      await expect(
        service.updatePerformance(performanceId, {
          sets: [{} as any],
        }),
      ).rejects.toThrow('At least one measurement is required');

      expect(mockTransaction.performanceSet.update).not.toHaveBeenCalled();
      expect(mockTransaction.performanceSet.create).not.toHaveBeenCalled();
    });

    it('should throw BadRequestException when a set ID does not belong to the performance', async () => {
      mockTransaction.performance.findUnique.mockResolvedValue(mockPerformance);

      await expect(
        service.updatePerformance(performanceId, {
          sets: [
            {
              id: 'invalid-set-id',
              weight: 100,
              reps: 10,
            },
          ],
        }),
      ).rejects.toThrow('Invalid set ID');

      expect(mockTransaction.performanceSet.deleteMany).not.toHaveBeenCalled();
      expect(mockTransaction.performanceSet.update).not.toHaveBeenCalled();
      expect(mockTransaction.performanceSet.create).not.toHaveBeenCalled();
    });

    it('should throw BadRequestException when all sets are removed', async () => {
      mockTransaction.performance.findUnique.mockResolvedValue(mockPerformance);

      await expect(
        service.updatePerformance(performanceId, {
          sets: [],
        }),
      ).rejects.toThrow('A performance must contain at least one set');

      expect(mockTransaction.performanceSet.deleteMany).not.toHaveBeenCalled();
    });

    it('should propagate errors from the transaction', async () => {
      const error = new Error('Database error');

      mockPrismaService.$transaction.mockRejectedValue(error);

      await expect(
        service.updatePerformance(performanceId, {
          date: new Date(),
        }),
      ).rejects.toThrow(error);
    });
  });

  // ---------------------------------------------------------------------------
  // DELETE PERFORMANCE
  // ---------------------------------------------------------------------------

  describe('deletePerformance', () => {
    it('should delete an existing performance', async () => {
      mockPrismaService.performance.findUnique.mockResolvedValue(
        mockPerformance,
      );

      mockPrismaService.performance.delete.mockResolvedValue(mockPerformance);

      const result = await service.deletePerformance(performanceId);

      expect(mockPrismaService.performance.findUnique).toHaveBeenCalledWith({
        where: { id: performanceId },
      });

      expect(mockPrismaService.performance.delete).toHaveBeenCalledWith({
        where: { id: performanceId },
      });

      expect(result).toEqual(mockPerformance);
    });

    it('should throw NotFoundException when the performance does not exist', async () => {
      mockPrismaService.performance.findUnique.mockResolvedValue(null);

      await expect(service.deletePerformance(performanceId)).rejects.toThrow(
        'Performance not found or not authorized',
      );

      expect(mockPrismaService.performance.delete).not.toHaveBeenCalled();
    });

    it('should propagate an error when Prisma cannot delete the performance', async () => {
      const error = new Error('Database error');

      mockPrismaService.performance.findUnique.mockResolvedValue(
        mockPerformance,
      );

      mockPrismaService.performance.delete.mockRejectedValue(error);

      await expect(service.deletePerformance(performanceId)).rejects.toThrow(
        error,
      );
    });
  });

  // ---------------------------------------------------------------------------
  // FIND ALL
  // ---------------------------------------------------------------------------

  describe('findAll', () => {
    const expectedExercise = {
      id: 'exercise-123',
      title: 'Bench Press',
    };

    const expectedPerformances = [
      {
        id: 'performance-2',
        exerciseId,
        date: new Date('2026-11-27T10:00:00.000Z'),
        sets: [
          {
            id: 'set-2',
            performanceId: 'performance-2',
            weight: 120,
            reps: 8,
            duration: null,
            distance: null,
          },
        ],
      },
      {
        id: 'performance-1',
        exerciseId,
        date: new Date('2026-11-20T10:00:00.000Z'),
        sets: [
          {
            id: 'set-1',
            performanceId: 'performance-1',
            weight: 100,
            reps: 10,
            duration: null,
            distance: null,
          },
        ],
      },
    ];

    it('should return the first page of performances and total count', async () => {
      mockPrismaService.performance.findMany.mockResolvedValue(
        expectedPerformances,
      );

      mockPrismaService.performance.count.mockResolvedValue(2);

      const result = await service.findAll(exerciseId, { take: 10 });

      expect(mockPrismaService.exercise.findUnique).toHaveBeenCalledWith({
        where: { id: exerciseId },
        select: {
          id: true,
          title: true,
          prCalculations: true,
        },
      });

      expect(mockPrismaService.performance.findFirst).not.toHaveBeenCalled();

      expect(mockPrismaService.performance.findMany).toHaveBeenCalledWith({
        where: {
          AND: [{ exerciseId }, {}],
        },
        include: { sets: true },
        orderBy: [{ date: 'desc' }, { id: 'desc' }],
        take: 11,
      });

      expect(mockPrismaService.performance.count).toHaveBeenCalledWith({
        where: { exerciseId },
      });

      expect(result).toEqual({
        data: expectedPerformances,
        exercise: expectedExercise,
        total: 2,
        nextCursor: null,
        hasMore: false,
      });
    });

    it.each(['date-asc', 'date-desc'] as const)(
      'should sort performances by %s',
      async (sortBy) => {
        mockPrismaService.performance.findMany.mockResolvedValue(
          expectedPerformances,
        );

        mockPrismaService.performance.count.mockResolvedValue(2);

        await service.findAll(exerciseId, {
          take: 10,
          sortBy,
        });

        const direction = sortBy === 'date-asc' ? 'asc' : 'desc';

        expect(mockPrismaService.performance.findMany).toHaveBeenCalledWith({
          where: {
            AND: [{ exerciseId }, {}],
          },
          include: { sets: true },
          orderBy: [{ date: direction }, { id: 'desc' }],
          take: 11,
        });

        expect(mockPrismaService.performance.count).toHaveBeenCalledWith({
          where: { exerciseId },
        });
      },
    );

    it('should return an empty array and zero total when there are no performances', async () => {
      mockPrismaService.performance.findMany.mockResolvedValue([]);
      mockPrismaService.performance.count.mockResolvedValue(0);

      const result = await service.findAll(exerciseId, { take: 10 });

      expect(result).toEqual({
        data: [],
        exercise: expectedExercise,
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
          exerciseId,
          date: new Date('2026-11-15T10:00:00.000Z'),
          sets: [
            {
              id: 'set-3',
              performanceId: 'performance-3',
              weight: 90,
              reps: 12,
              duration: null,
              distance: null,
            },
          ],
        },
      ];

      mockPrismaService.performance.findMany.mockResolvedValue(performances);
      mockPrismaService.performance.count.mockResolvedValue(3);

      const result = await service.findAll(exerciseId, { take: 2 });

      expect(mockPrismaService.performance.findMany).toHaveBeenCalledWith({
        where: {
          AND: [{ exerciseId }, {}],
        },
        include: { sets: true },
        orderBy: [{ date: 'desc' }, { id: 'desc' }],
        take: 3,
      });

      expect(result).toEqual({
        data: performances.slice(0, 2),
        exercise: expectedExercise,
        total: 3,
        nextCursor: 'performance-1',
        hasMore: true,
      });
    });

    it('should return the next page using the cursor with the default sorting', async () => {
      const cursorDate = new Date('2026-11-20T10:00:00.000Z');

      mockPrismaService.performance.findFirst.mockResolvedValue({
        id: performanceId,
        date: cursorDate,
      });

      const nextPerformance = {
        id: 'performance-3',
        exerciseId,
        date: new Date('2026-11-15T10:00:00.000Z'),
        sets: [mockSet],
      };

      mockPrismaService.performance.findMany.mockResolvedValue([
        nextPerformance,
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
          AND: [
            { exerciseId },
            {
              OR: [
                { date: { lt: cursorDate } },
                {
                  date: cursorDate,
                  id: { lt: performanceId },
                },
              ],
            },
          ],
        },
        include: { sets: true },
        orderBy: [{ date: 'desc' }, { id: 'desc' }],
        take: 11,
      });

      expect(mockPrismaService.performance.count).toHaveBeenCalledWith({
        where: { exerciseId },
      });

      expect(result).toEqual({
        data: [nextPerformance],
        exercise: expectedExercise,
        total: 3,
        nextCursor: null,
        hasMore: false,
      });
    });

    it.each([
      {
        sortBy: 'date-asc',
        operator: 'gt',
        direction: 'asc',
      },
      {
        sortBy: 'date-desc',
        operator: 'lt',
        direction: 'desc',
      },
    ] as const)(
      'should apply the correct cursor filter for $sortBy',
      async ({ sortBy, operator, direction }) => {
        const cursorDate = new Date('2026-11-20T10:00:00.000Z');

        mockPrismaService.performance.findFirst.mockResolvedValue({
          id: performanceId,
          date: cursorDate,
        });

        mockPrismaService.performance.findMany.mockResolvedValue([]);
        mockPrismaService.performance.count.mockResolvedValue(3);

        const result = await service.findAll(exerciseId, {
          cursor: performanceId,
          take: 10,
          sortBy,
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
            AND: [
              { exerciseId },
              {
                OR: [
                  { date: { [operator]: cursorDate } },
                  {
                    date: cursorDate,
                    id: { lt: performanceId },
                  },
                ],
              },
            ],
          },
          include: { sets: true },
          orderBy: [{ date: direction }, { id: 'desc' }],
          take: 11,
        });

        expect(mockPrismaService.performance.count).toHaveBeenCalledWith({
          where: { exerciseId },
        });

        expect(result).toEqual({
          data: [],
          exercise: expectedExercise,
          total: 3,
          nextCursor: null,
          hasMore: false,
        });
      },
    );

    it('should throw NotFoundException when the cursor does not exist', async () => {
      mockPrismaService.performance.findFirst.mockResolvedValue(null);

      await expect(
        service.findAll(exerciseId, {
          cursor: 'invalid-cursor',
          take: 10,
        }),
      ).rejects.toThrow('Cursor not found');

      expect(mockPrismaService.performance.findMany).not.toHaveBeenCalled();
      expect(mockPrismaService.performance.count).not.toHaveBeenCalled();
    });

    it('should use the default take when not provided', async () => {
      mockPrismaService.performance.findMany.mockResolvedValue([]);
      mockPrismaService.performance.count.mockResolvedValue(0);

      await service.findAll(exerciseId, {});

      expect(mockPrismaService.performance.findMany).toHaveBeenCalledWith({
        where: {
          AND: [{ exerciseId }, {}],
        },
        include: { sets: true },
        orderBy: [{ date: 'desc' }, { id: 'desc' }],
        take: DEFAULT_TAKE + 1,
      });
    });

    it('should throw NotFoundException when the exercise does not exist', async () => {
      mockPrismaService.exercise.findUnique.mockResolvedValue(null);

      await expect(service.findAll(exerciseId, { take: 10 })).rejects.toThrow(
        `Exercise with id ${exerciseId} not found`,
      );

      expect(mockPrismaService.performance.findFirst).not.toHaveBeenCalled();
      expect(mockPrismaService.performance.findMany).not.toHaveBeenCalled();
      expect(mockPrismaService.performance.count).not.toHaveBeenCalled();
    });
  });

  // ---------------------------------------------------------------------------
  // CREATE SET
  // ---------------------------------------------------------------------------

  describe('createSet', () => {
    it('should create a set associated with an existing performance', async () => {
      const dto: SetDto = {
        weight: 100,
        reps: 10,
      };

      const expectedResult = {
        ...mockSet,
      };

      mockPrismaService.performance.findUnique.mockResolvedValue(
        mockPerformance,
      );

      mockPrismaService.performanceSet.create.mockResolvedValue(expectedResult);

      const result = await service.createSet(performanceId, dto);

      expect(mockPrismaService.performance.findUnique).toHaveBeenCalledWith({
        where: { id: performanceId },
      });

      expect(mockPrismaService.performanceSet.create).toHaveBeenCalledWith({
        data: {
          performanceId,
          ...dto,
        },
      });

      expect(result).toEqual(expectedResult);
    });

    it('should throw NotFoundException when the performance does not exist', async () => {
      mockPrismaService.performance.findUnique.mockResolvedValue(null);

      await expect(
        service.createSet(performanceId, {
          weight: 100,
          reps: 10,
        }),
      ).rejects.toThrow('Performance not found');

      expect(mockPrismaService.performanceSet.create).not.toHaveBeenCalled();
    });

    it('should throw BadRequestException when the set has no measurement', async () => {
      mockPrismaService.performance.findUnique.mockResolvedValue(
        mockPerformance,
      );

      await expect(
        service.createSet(performanceId, {} as SetDto),
      ).rejects.toThrow('At least one measurement is required');

      expect(mockPrismaService.performanceSet.create).not.toHaveBeenCalled();
    });

    it('should accept zero as a valid measurement', async () => {
      mockPrismaService.performance.findUnique.mockResolvedValue(
        mockPerformance,
      );

      mockPrismaService.performanceSet.create.mockResolvedValue({
        ...mockSet,
        weight: 0,
        reps: 0,
      });

      await expect(
        service.createSet(performanceId, {
          weight: 0,
          reps: 0,
        }),
      ).resolves.toBeDefined();
    });
  });

  // ---------------------------------------------------------------------------
  // DELETE SET
  // ---------------------------------------------------------------------------

  describe('deleteSet', () => {
    it('should delete a set when the performance has multiple sets', async () => {
      mockTransaction.performance.findUnique.mockResolvedValue(mockPerformance);

      mockTransaction.performanceSet.delete.mockResolvedValue(mockSet);

      const result = await service.deleteSet(performanceId, setId);

      expect(mockTransaction.performance.findUnique).toHaveBeenCalledWith({
        where: { id: performanceId },
        include: { sets: true },
      });

      expect(mockTransaction.performanceSet.delete).toHaveBeenCalledWith({
        where: { id: setId },
      });

      expect(result).toEqual({ success: true });
    });

    it('should throw NotFoundException when the performance does not exist', async () => {
      mockTransaction.performance.findUnique.mockResolvedValue(null);

      await expect(service.deleteSet(performanceId, setId)).rejects.toThrow(
        'Performance not found',
      );

      expect(mockTransaction.performanceSet.delete).not.toHaveBeenCalled();
    });

    it('should throw BadRequestException when trying to delete the last set', async () => {
      mockTransaction.performance.findUnique.mockResolvedValue({
        ...mockPerformance,
        sets: [mockSet],
      });

      await expect(service.deleteSet(performanceId, setId)).rejects.toThrow(
        'A performance must contain at least one set',
      );

      expect(mockTransaction.performanceSet.delete).not.toHaveBeenCalled();
    });

    it('should throw NotFoundException when the set does not belong to the performance', async () => {
      mockTransaction.performance.findUnique.mockResolvedValue(mockPerformance);

      await expect(
        service.deleteSet(performanceId, 'invalid-set-id'),
      ).rejects.toThrow('Set not found');

      expect(mockTransaction.performanceSet.delete).not.toHaveBeenCalled();
    });
  });
});
