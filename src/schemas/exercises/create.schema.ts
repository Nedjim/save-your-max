import * as z from 'zod';
import { PRCalculation } from '@/src/types/exercises';

export const METRICS_ORDER: PRCalculation[] = [
  'WEIGHT',
  'REPS',
  'DURATION',
  'DISTANCE',
];

export const PRCalculationSchema = z.enum(METRICS_ORDER);

export const createExerciseSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Exercise name is required')
    .max(50, 'The name is too long'),
  prCalculations: z.array(PRCalculationSchema),
});
