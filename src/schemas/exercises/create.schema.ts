import * as z from 'zod';

export const PRCalculationSchema = z.enum(['CHARGE', 'DURATION', 'DISTANCE']);

export const createExerciseSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Exercise name is required')
    .max(50, 'The name is too long'),
  prCalculations: z.array(PRCalculationSchema),
});
