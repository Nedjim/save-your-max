import { PaginatedResponse } from '../common/api';
import { Performance, PerformanceMeasurements } from '.';
import { Exercise } from '../exercises';

export type CreateSetPayload = {
  [K in keyof PerformanceMeasurements]?: NonNullable<
    PerformanceMeasurements[K]
  >;
};

export type CreatePerformancePayload = {
  date: string;
  sets: CreateSetPayload[];
  restBetweenSets?: number | null;
};

export type UpdateSetPayload = PerformanceMeasurements & {
  weight?: number;
  reps?: number;
  duration?: number;
  distance?: number;
};

export type UpdatePerformancePayload = {
  date?: string;
  sets?: UpdateSetPayload[];
  restBetweenSets?: number | null;
};

export type GetPerformancesResponse = PaginatedResponse<Performance> & {
  exercise: Pick<Exercise, 'id' | 'title' | 'prCalculations'>;
};
