import { PaginatedResponse } from '../common/api';
import { Exercise, PRCalculation } from '.';
import { ExercisesSortType } from './filters';

export type CreateExercisePayload = {
  title: string;
  prCalculations: PRCalculation[];
};

export type GetExercisesResponse = PaginatedResponse<Exercise>;

export type FindExercisesParams = {
  search?: string;
  take?: number;
  sortBy?: ExercisesSortType;
};
