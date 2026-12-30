import { Metric } from '@/src/types/exercises';
import { PerformanceFieldsValue } from '@/src/types/performances/forms';

export const PERFORMANCE_FIELDS: Record<
  Metric,
  readonly PerformanceFieldsValue[]
> = {
  WEIGHT: ['weight'],
  DURATION: ['duration'],
  DISTANCE: ['distance'],
  REPS: ['reps'],
};

export const METRIC_NAME_BY_FIELD: Record<PerformanceFieldsValue, Metric> = {
  weight: 'WEIGHT',
  reps: 'REPS',
  duration: 'DURATION',
  distance: 'DISTANCE',
};
