export const PERFORMANCE_SORT_VALUES = ['date-desc', 'date-asc'] as const;

export type PerformanceSortValue = (typeof PERFORMANCE_SORT_VALUES)[number];

export const DEFAULT_PERFORMANCE_SORT_VALUE: PerformanceSortValue = 'date-desc';
