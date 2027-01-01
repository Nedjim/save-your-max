import { PaginatedResponse } from '../common/api';
import { Exercise, Metric } from '.';
import { ExercisesSortType } from './filters';

export type CreateExercisePayload = {
  title: string;
  metrics: Metric[];
};

export type UpdateExercisePayload = Partial<CreateExercisePayload>;

export type GetExercisesResponse = PaginatedResponse<Exercise>;

export type FindExercisesParams = {
  search?: string;
  take?: number;
  sortBy?: ExercisesSortType;
};
