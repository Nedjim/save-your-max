import { Test, TestingModule } from '@nestjs/testing';
import { CursorPaginationDto } from 'src/common/dto/cursor-pagination.dto';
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
        date: new Date('2026-11-27T10:00:00.000Z'),
        sets: [
          {
            weight: 100,
            reps: 10,
          },
          {
            weight: 110,
            reps: 8,
          },
        ],
      };

      const expectedResult = {
        id: 'performance-123',
        exerciseId,
        date: dto.date,
        sets: [
          {
            id: 'set-123',
            weight: 100,
            reps: 10,
            duration: null,
            distance: null,
          },
          {
            id: 'set-456',
            weight: 110,
            reps: 8,
            duration: null,
            distance: null,
          },
        ],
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
      const dto = {
        date: new Date('2026-11-27T10:00:00.000Z'),
        sets: [],
      } as PerformanceDto;

      const expectedResult = {
        id: 'performance-123',
        exerciseId,
        date: dto.date,
        sets: [],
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
        date: new Date('2026-11-27T10:00:00.000Z'),
        sets: [
          {
            weight: 100,
            reps: 10,
          },
        ],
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
    it('should return performances for an exercise', async () => {
      const pagination: CursorPaginationDto = {
        take: 10,
      };

      const expectedResult = {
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
            ],
          },
        ],
        total: 1,
        nextCursor: null,
        hasMore: false,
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

    it('should return an empty list when no performances exist', async () => {
      const pagination: CursorPaginationDto = {
        take: 10,
      };

      const expectedResult = {
        data: [],
        total: 0,
        nextCursor: null,
        hasMore: false,
      };

      mockPerformancesService.findAll.mockResolvedValue(expectedResult);

      const result = await controller.findAll(exerciseId, pagination);

      expect(mockPerformancesService.findAll).toHaveBeenCalledWith(
        exerciseId,
        pagination,
      );

      expect(result).toEqual(expectedResult);
    });

    it('should propagate errors from the service', async () => {
      const pagination: CursorPaginationDto = {
        take: 10,
      };

      const error = new Error('Exercise not found');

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
