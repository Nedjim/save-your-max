import { PERFORMANCE_FIELDS } from '../../constants/performances/metrics';
import { PRCalculation } from '../../types/exercises';

export const getPerformanceFields = (metric: PRCalculation) => {
  return PERFORMANCE_FIELDS[metric];
};
