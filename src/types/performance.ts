import { ScrollView } from 'react-native';
import * as z from 'zod';
import { editPerformanceSchema } from '../schemas/performances/edit.schema';
import { FormError } from './ui';

/**
 * Represents a performance entry for a specific exercise.
 * 
 * This model stores the result of a workout session (e.g. weight and repetitions)
 * and is associated to an exercise.
 * 
 * 1. **id** - Unique identifier (UUID) of the performance (primary key)
 * 2. **date** - Date when the performance was performed (ISO 8601 string)
 * 3. **weight** - Weight lifted for the exercise (unit depends on the system: kg, lbs, etc.)
 * 4. **reps** - Number of repetitions performed
 * 5. **createdAt** - Performance creation date (ISO 8601 string)
 * 6. **updatedAt** - Last update date of the performance (ISO 8601 string)
 * 7. **exerciseId** - Identifier of the associated exercise (foreign key)
 * 
 * @example
 * const performance: Performance = {
      "id": "uuid-58",
      "date": "2026-03-29T08:31:04.487Z",
      "weight": 35,
      "reps": 12,
      "createdAt": "2026-03-29T08:31:06.351Z",
      "updatedAt": "2026-03-29T08:31:06.351Z",
      "exerciseId": "uuid-exercise-1234"
    }
 * 
 */
export type Performance = {
  id: string;
  date: string;
  weight?: number;
  reps?: number;
  duration?: number;
  distance?: number;
  createdAt: string;
  updatedAt: string;
  exerciseId: string;
};

export type CreatePerformancePayload = {
  weight?: number;
  reps?: number;
  duration?: number;
  distance?: number;
  date: string;
};

/**
 * Represents the payload required to update an existing performance.
 * 
 * This payload combines:
 * - a partial version of `CreatePerformancePayload` (only the fields to update are required)
 * - a required `id` to identify the performance to update
 * 
 * @example
 * const payload: UpdatePerformancePayload = {
      "id": "uuid-58",
      "weight": 35,
      "reps": 12,
      "date": "2026-03-29T08:31:06.351Z",
    }
 */
export type UpdatePerformancePayload = Partial<CreatePerformancePayload> & {
  id: string;
};

/**
 * Type inferred from the Zod schema.
 *
 * 1. **weight** - String (input value)
 * 2. **reps** - String (input value)
 * 3. **duration** - Number (duration in seconds)
 * 4. **distance** - Number (distance value)
 * 5. **date** - String (ISO 8601 string)
 */
export type EditPerformanceZodValues = z.infer<typeof editPerformanceSchema>;

export type UpdatePerformanceFormErrors = Partial<
  Record<keyof EditPerformanceFormValues, FormError>
>;

export type FetchPerformancesResponse = {
  data: Performance[];
  total: number;
  nextCursor: string | null;
  hasMore: boolean;
};

export type EditPerformanceFormValues = z.input<typeof editPerformanceSchema>;

export type EditPerformanceFormData = z.output<typeof editPerformanceSchema>;

export type PerformanceFieldsValue =
  | 'weight'
  | 'reps'
  | 'duration'
  | 'distance';

export type ScrollViewRef =
  NonNullable<React.ComponentProps<typeof ScrollView>['ref']> extends React.Ref<
    infer T
  >
    ? T
    : never;
