import { PRCalculation } from "@/src/types/exercises";
import { PerformanceFieldsValue } from "@/src/types/performances/forms";

export const PERFORMANCE_FIELDS: Record<
  PRCalculation,
  readonly PerformanceFieldsValue[]
> = {
  CHARGE: ['weight', 'reps'],
  DURATION: ['duration'],
  DISTANCE: ['distance'],
};