import { z } from 'zod';
import { createExerciseSchema } from '@/src/schemas/exercises/create.schema';

export type CreateExerciseStep = 1 | 2;

export type EditExerciseFormValues = z.input<typeof createExerciseSchema>;
export type EditExerciseFormData = z.output<typeof createExerciseSchema>;
