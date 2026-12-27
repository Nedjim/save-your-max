import { Test, TestingModule } from '@nestjs/testing';
import { FindPerformancesDto } from '../dto/find-performance.dto';
import { PerformanceDto } from '../dto/performance.dto';
import { ExercisePerformanceController } from '../exercise-performances.controller';
import { PerformancesService } from '../performances.service';

describe('ExercisePerformanceController', () => {
  let controller: ExercisePerformanceController;

  const mockPerformancesService = {
    createPerformance: jest.fn(),
    findAll: jest.fn(),
  };

  const exerciseId = 'exercise-123';

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [ExercisePerformanceController],
      providers: [
        {
          provide: PerformancesService,
          useValue: mockPerformancesService,
        },
      ],
    }).compile();

    controller = module.get<ExercisePerformanceController>(
      ExercisePerformanceController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a performance with multiple sets', async () => {
      const dto: PerformanceDto = {
        sets: [
          { weight: 100, reps: 10 },
          { weight: 102.5, reps: 8 },
          { weight: 105, reps: 5 },
        ],
      };

      const expectedResult = {
        id: 'performance-123',
        ...dto,
        exerciseId,
      };

      mockPerformancesService.createPerformance.mockResolvedValue(
        expectedResult,
      );

      const result = await controller.create(exerciseId, dto);

      expect(mockPerformancesService.createPerformance).toHaveBeenCalledTimes(
        1,
      );

      expect(mockPerformancesService.createPerformance).toHaveBeenCalledWith(
        exerciseId,
        { ...dto },
      );

      expect(result).toEqual(expectedResult);
    });

    it('should create a performance without sets', async () => {
      const dto: PerformanceDto = {
        sets: [],
      };

      const expectedResult = {
        id: 'performance-123',
        ...dto,
        exerciseId,
      };

      mockPerformancesService.createPerformance.mockResolvedValue(
        expectedResult,
      );

      const result = await controller.create(exerciseId, dto);

      expect(mockPerformancesService.createPerformance).toHaveBeenCalledTimes(
        1,
      );

      expect(mockPerformancesService.createPerformance).toHaveBeenCalledWith(
        exerciseId,
        { ...dto },
      );

      expect(result).toEqual(expectedResult);
    });

    it('should propagate errors from the service', async () => {
      const dto: PerformanceDto = {
        sets: [{ weight: 100, reps: 10 }],
      };

      const error = new Error('Failed to create performance');

      mockPerformancesService.createPerformance.mockRejectedValue(error);

      await expect(controller.create(exerciseId, dto)).rejects.toThrow(error);

      expect(mockPerformancesService.createPerformance).toHaveBeenCalledWith(
        exerciseId,
        { ...dto },
      );
    });
  });

  describe('findAll', () => {
    const expectedResult = {
      exercise: {
        id: exerciseId,
        title: 'Bench Press',
        prCalculations: ['CHARGE'],
      },
      data: [
        {
          id: 'performance-123',
          exerciseId,
          date: new Date('2026-11-27T10:00:00.000Z'),
          sets: [
            {
              id: 'set-123',
              weight: 100,
              reps: 10,
              duration: null,
              distance: null,
            },
            {
              id: 'set-124',
              weight: 102.5,
              reps: 8,
              duration: null,
              distance: null,
            },
          ],
        },
      ],
      total: 5,
      nextCursor: 'performance-123',
      hasMore: true,
    };

    it('should return paginated performances with their sets', async () => {
      const pagination: FindPerformancesDto = {
        take: 10,
      };

      mockPerformancesService.findAll.mockResolvedValue(expectedResult);

      const result = await controller.findAll(exerciseId, pagination);

      expect(mockPerformancesService.findAll).toHaveBeenCalledTimes(1);

      expect(mockPerformancesService.findAll).toHaveBeenCalledWith(
        exerciseId,
        pagination,
      );

      expect(result).toEqual(expectedResult);
    });

    it('should pass cursor, take and sortBy parameters to the service', async () => {
      const pagination: FindPerformancesDto = {
        cursor: 'performance-123',
        take: 5,
        sortBy: 'date-desc',
      };

      mockPerformancesService.findAll.mockResolvedValue(expectedResult);

      await controller.findAll(exerciseId, pagination);

      expect(mockPerformancesService.findAll).toHaveBeenCalledWith(
        exerciseId,
        pagination,
      );
    });

    it.each(['date-asc', 'date-desc'] as const)(
      'should pass %s sorting to the service',
      async (sortBy) => {
        const pagination: FindPerformancesDto = {
          take: 10,
          sortBy,
        };

        mockPerformancesService.findAll.mockResolvedValue(expectedResult);

        await controller.findAll(exerciseId, pagination);

        expect(mockPerformancesService.findAll).toHaveBeenCalledWith(
          exerciseId,
          pagination,
        );
      },
    );

    it('should propagate errors from the service', async () => {
      const pagination: FindPerformancesDto = {
        cursor: 'invalid-cursor',
        take: 10,
      };

      const error = new Error('Cursor not found');

      mockPerformancesService.findAll.mockRejectedValue(error);

      await expect(controller.findAll(exerciseId, pagination)).rejects.toThrow(
        error,
      );

      expect(mockPerformancesService.findAll).toHaveBeenCalledWith(
        exerciseId,
        pagination,
      );
    });
  });
});
