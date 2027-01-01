import { z } from 'zod';
import { editExerciseSchema } from '@/src/schemas/exercises/create.schema';
import { Metric } from '.';

export type CreateExerciseStep = 1 | 2;

export type EditExerciseFormValues = z.input<typeof editExerciseSchema>;
export type EditExerciseFormData = z.output<typeof editExerciseSchema>;

export type MetricSummary = {
  metric: Metric;
  value: number;
};
