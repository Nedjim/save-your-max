import { Test, TestingModule } from '@nestjs/testing';
import { ProfileGuard } from 'src/modules/auth/profile.guard';
import { CreateExercisesDto } from '../dto/create-exercise.dto';
import { FindExercisesDto } from '../dto/find-exercises.dto';
import { UpdateExerciseDto } from '../dto/update-exercise.dto';
import { ExercisesController } from '../exercises.controller';
import { ExercisesService } from '../exercises.service';

describe('ExercisesController', () => {
  let controller: ExercisesController;

  const mockExercisesService = {
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    findAll: jest.fn(),
  };

  const profileId = 'profile-123';

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [ExercisesController],
      providers: [
        {
          provide: ExercisesService,
          useValue: mockExercisesService,
        },
      ],
    })
      .overrideGuard(ProfileGuard)
      .useValue({
        canActivate: jest.fn(() => true),
      })
      .compile();

    controller = module.get<ExercisesController>(ExercisesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create an exercise for the current profile', async () => {
      const dto: CreateExercisesDto = {
        title: 'Bench Press',
        metrics: ['DISTANCE'],
      };

      const expectedResult = {
        id: 'exercise-123',
        title: 'Bench Press',
        profileId,
        metrics: ['DISTANCE'],
      };

      mockExercisesService.create.mockResolvedValue(expectedResult);

      const result = await controller.create(
        { profile: { id: profileId } },
        dto,
      );

      expect(mockExercisesService.create).toHaveBeenCalledWith(profileId, dto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('update', () => {
    it('should update an exercise belonging to the current profile', async () => {
      const exerciseId = 'exercise-123';

      const dto: UpdateExerciseDto = {
        title: 'Updated Bench Press',
        metrics: ['WEIGHT', 'REPS'],
      };

      const expectedResult = {
        id: exerciseId,
        title: 'Updated Bench Press',
        profileId,
        metrics: ['WEIGHT', 'REPS'],
      };

      mockExercisesService.update.mockResolvedValue(expectedResult);

      const result = await controller.update(
        { profile: { id: profileId } },
        exerciseId,
        dto,
      );

      expect(mockExercisesService.update).toHaveBeenCalledWith(
        profileId,
        exerciseId,
        dto,
      );

      expect(result).toEqual(expectedResult);
    });
  });

  describe('delete', () => {
    it('should delete an exercise belonging to the current profile', async () => {
      const exerciseId = 'exercise-123';
      const expectedResult = { count: 1 };

      mockExercisesService.delete.mockResolvedValue(expectedResult);

      const result = await controller.delete(
        { profile: { id: profileId } },
        exerciseId,
      );

      expect(mockExercisesService.delete).toHaveBeenCalledWith(
        profileId,
        exerciseId,
      );
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findAll', () => {
    it('should return exercises for the current profile using the provided filters', async () => {
      const query: FindExercisesDto = {
        search: 'squat',
        sortBy: 'name-desc',
        take: 10,
        cursor: 'exercise-123',
        metrics: ['WEIGHT', 'REPS'],
      };

      const expectedResult = {
        data: [
          {
            id: 'exercise-456',
            title: 'Back Squat',
            profileId,
          },
        ],
        total: 1,
        totalCount: 5,
        nextCursor: null,
        hasMore: false,
      };

      mockExercisesService.findAll.mockResolvedValue(expectedResult);

      const result = await controller.findAll(
        { profile: { id: profileId } },
        query,
      );

      expect(mockExercisesService.findAll).toHaveBeenCalledWith(
        profileId,
        query,
      );
      expect(result).toEqual(expectedResult);
    });
  });
});
