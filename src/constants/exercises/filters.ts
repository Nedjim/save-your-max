import { PRCalculation } from '@/src/types/exercises';
import { ExercisesSortType } from '@/src/types/exercises/filters';

export const EXERCISES_SORT_OPTIONS: ExercisesSortType[] = [
  'name-asc',
  'name-desc',
  'date-desc',
  'date-asc',
];

export const EXERCISE_METRIC_FILTER_OPTIONS: PRCalculation[] = [
  'WEIGHT',
  'REPS',
  'DURATION',
  'DISTANCE',
];
