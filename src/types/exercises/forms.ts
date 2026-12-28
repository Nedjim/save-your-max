import { z } from 'zod';
import { createExerciseSchema } from '@/src/schemas/exercises/create.schema';

export type EditExerciseFormValues = z.input<typeof createExerciseSchema>;
export type EditExerciseFormData = z.output<typeof createExerciseSchema>;
