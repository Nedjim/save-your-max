import { SortType } from '../common/filters';

export type PerformancesSortType = Extract<SortType, 'date-desc' | 'date-asc'>;
