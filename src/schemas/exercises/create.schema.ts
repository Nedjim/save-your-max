import * as z from 'zod';
import { Metric } from '@/src/types/exercises';

export const METRICS_ORDER: Metric[] = [
  'WEIGHT',
  'REPS',
  'DURATION',
  'DISTANCE',
];

export const MetricSchema = z.enum(METRICS_ORDER);

export const createExerciseSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Exercise name is required')
    .max(50, 'The name is too long'),
  metrics: z.array(MetricSchema).min(1, 'Select at least one metric'),
});
