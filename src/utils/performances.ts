import { PerformanceFieldsValue, PRCalculation } from '../types';

export const DEFAULT_TAKE = 10;

export const PERFORMANCE_FIELDS: Record<
  PRCalculation,
  readonly PerformanceFieldsValue[]
> = {
  CHARGE: ['weight', 'reps'],
  DURATION: ['duration'],
  DISTANCE: ['distance'],
};

export const getPerformanceFields = (metric: PRCalculation) => {
  return PERFORMANCE_FIELDS[metric];
};

export const hasSetMeasurements = <
  T extends {
    weight?: string | number | null;
    reps?: string | number | null;
    duration?: number | null;
    distance?: string | number | null;
  },
>(
  set?: T,
): boolean => {
  if (!set) return false;

  return [set.weight, set.reps, set.duration, set.distance].some(
    (value) => value !== undefined && value !== null && value !== '',
  );
};
