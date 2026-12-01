import { Test, TestingModule } from '@nestjs/testing';
import { CreatePerformanceDto } from '../dto/create-performance.dto';
import { CursorPaginationDto } from '../dto/cursor-pagination.dto';
import { ExercisePerformanceController } from '../exercise-performances.controller';
import { PerformancesService } from '../performances.service';

describe('ExercisePerformanceController', () => {
  let controller: ExercisePerformanceController;

  const mockPerformancesService = {
    create: jest.fn(),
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
    it('should create a performance', async () => {
      const dto: CreatePerformanceDto = {
        weight: 100,
        reps: 10,
      };

      const expectedResult = {
        id: 'performance-123',
        ...dto,
        exerciseId,
      };

      mockPerformancesService.create.mockResolvedValue(expectedResult);

      const result = await controller.create(exerciseId, dto);

      expect(mockPerformancesService.create).toHaveBeenCalledWith(
        exerciseId,
        dto,
      );

      expect(result).toEqual(expectedResult);
    });
  });

  describe('findAll', () => {
    const expectedResult = {
      data: [
        {
          id: 'performance-123',
          weight: 100,
          reps: 10,
          exerciseId,
          date: new Date('2026-11-27T10:00:00.000Z'),
        },
      ],
      total: 5,
      nextCursor: 'performance-123',
      hasMore: true,
    };

    it('should return paginated performances', async () => {
      const pagination: CursorPaginationDto = {
        take: 10,
      };

      mockPerformancesService.findAll.mockResolvedValue(expectedResult);

      const result = await controller.findAll(exerciseId, pagination);

      expect(mockPerformancesService.findAll).toHaveBeenCalledWith(
        exerciseId,
        pagination,
      );

      expect(result).toEqual(expectedResult);
    });

    it('should pass cursor and take parameters to the service', async () => {
      const pagination: CursorPaginationDto = {
        cursor: 'performance-123',
        take: 5,
      };

      mockPerformancesService.findAll.mockResolvedValue(expectedResult);

      await controller.findAll(exerciseId, pagination);

      expect(mockPerformancesService.findAll).toHaveBeenCalledWith(
        exerciseId,
        pagination,
      );
    });

    it('should propagate errors from the service', async () => {
      const error = new Error('Cursor not found');

      mockPerformancesService.findAll.mockRejectedValue(error);

      await expect(
        controller.findAll(exerciseId, {
          cursor: 'invalid-cursor',
          take: 10,
        }),
      ).rejects.toThrow(error);
    });
  });
});
