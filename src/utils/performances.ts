import { PerformanceFieldsValue, PRCalculation } from '../types';

export const DEFAULT_TAKE = 10;

// type PerformanceWithEstimatedOneRM = Performance & {
//   estimatedOneRM: number | null;
// };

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

// export const getBestPerformance = (performances: Performance[]) => {
//   return performances.reduce((prev, curr) => {
//     if (!prev || curr.weight > prev.weight) {
//       return curr;
//     }

//     return prev;
//   }, performances[0]);
// };

// export const performancesFormatter = (
//   performances: Performance[],
// ): PerformanceWithEstimatedOneRM[] => {
//   return performances.map((perf) => ({
//     ...perf,
//     estimatedOneRM:
//       perf.reps > 1 ? estimateOneRepMax(perf.weight, perf.reps) : null,
//   }));
// };

// export const getBestEstimatedPerformance = (
//   performances: Performance[],
//   oneRM: number,
// ) => {
//   const formattedPerformances = performancesFormatter(performances);

//   return formattedPerformances.reduce<PerformanceWithEstimatedOneRM | null>(
//     (prev, curr) => {
//       if (curr.estimatedOneRM === null || curr.estimatedOneRM < oneRM) {
//         return prev;
//       }

//       if (!prev || curr.estimatedOneRM! > (prev.estimatedOneRM ?? -Infinity)) {
//         return curr;
//       }

//       return prev;
//     },
//     null,
//   );
// };
