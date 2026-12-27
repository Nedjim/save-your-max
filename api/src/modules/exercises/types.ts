export const EXERCISE_SORT_VALUES = [
  'name-asc',
  'name-desc',
  'date-desc',
  'date-asc',
] as const;

export type ExerciseSortValue = (typeof EXERCISE_SORT_VALUES)[number];

export const DEFAULT_EXERCISE_SORT_VALUE: ExerciseSortValue = 'name-asc';
