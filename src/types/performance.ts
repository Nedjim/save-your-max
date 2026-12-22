import { ScrollView } from 'react-native';
import * as z from 'zod';
import { editPerformanceSchema } from '../schemas/performances/edit.schema';
import { Exercise } from './exercise';

/**
 * Represents a performance entry for a specific exercise.
 *
 * This model stores the results of a workout session and contains one or more
 * sets, each with its own measurements (e.g. weight, repetitions, duration or distance).
 *
 * 1. **id** - Unique identifier (UUID) of the performance (primary key)
 * 2. **date** - Date when the performance was performed (ISO 8601 string)
 * 3. **createdAt** - Performance creation date (ISO 8601 string)
 * 4. **updatedAt** - Last update date of the performance (ISO 8601 string)
 * 5. **exerciseId** - Identifier of the associated exercise (foreign key)
 * 6. **sets** - List of sets recorded during this performance
 *
 * @example
 * const performance: Performance = {
 *   id: "uuid-performance-123",
 *   date: "2026-03-29T08:31:04.487Z",
 *   createdAt: "2026-03-29T08:31:06.351Z",
 *   updatedAt: "2026-03-29T08:31:06.351Z",
 *   exerciseId: "uuid-exercise-1234",
 *   sets: [
 *     {
 *       id: "uuid-set-1",
 *       createdAt: "2026-03-29T08:31:06.351Z",
 *       updatedAt: "2026-03-29T08:31:06.351Z",
 *       performanceId: "uuid-performance-123",
 *       weight: 35,
 *       reps: 12
 *     }
 *   ]
 * }
 */
export type Performance = {
  id: string;
  date: string;
  sets: PerformanceSet[];
  exerciseId: string;
  createdAt: string;
  updatedAt: string;
};

/**
 * Represents a set belonging to a specific performance.
 *
 * This model stores the measurements recorded for a single set.
 * The available measurements depend on the exercise and its tracking method.
 *
 * Fields:
 * 1. **id** - Unique identifier (UUID) of the set (primary key).
 * 2. **createdAt** - Set creation date (ISO 8601 string).
 * 3. **updatedAt** - Last update date of the set (ISO 8601 string).
 * 4. **performanceId** - Identifier of the associated performance (foreign key).
 * 5. **weight** - Weight used during the set (optional, in kilograms).
 * 6. **reps** - Number of repetitions performed (optional).
 * 7. **duration** - Duration of the set (optional, in seconds).
 * 8. **distance** - Distance covered during the set (optional, in meters).
 *
 * Measurements can be `null` when they are not recorded.
 *
 * @example
 * const performanceSet: PerformanceSet = {
 *   id: "uuid-set-1",
 *   createdAt: "2026-03-29T08:31:06.351Z",
 *   updatedAt: "2026-03-29T08:31:06.351Z",
 *   performanceId: "uuid-performance-123",
 *   weight: 35.5,
 *   reps: 12,
 *   duration: null,
 *   distance: null,
 * };
 */
export type PerformanceSet = {
  id: string;
  createdAt: string;
  updatedAt: string;
  performanceId: string;
} & PerformanceMeasurements;

export type PerformanceMeasurements = {
  weight?: number | null;
  reps?: number | null;
  duration?: number | null;
  distance?: number | null;
};

export type PerformanceFieldsValue = keyof PerformanceMeasurements;

export type CreateSetPayload = {
  [K in keyof PerformanceMeasurements]?: NonNullable<
    PerformanceMeasurements[K]
  >;
};

export type CreatePerformancePayload = {
  date: string;
  sets: CreateSetPayload[];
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

export type UpdateSetPayload = PerformanceMeasurements & {
  weight?: number;
  reps?: number;
  duration?: number;
  distance?: number;
};

export type UpdatePerformancePayload = {
  date?: string;
  sets?: UpdateSetPayload[];
};

/**
 * Type representing the input values managed by the performance form.
 *
 * 1. **date** - Date of the performance (ISO 8601 string)
 * 2. **sets** - List of sets entered in the form
 *    - **id** - Unique identifier (UUID) of an existing set (optional)
 *    - **weight** - Weight entered by the user (string or number, depending on the input component)
 *    - **reps** - Number of repetitions entered by the user
 *    - **duration** - Duration in seconds
 *    - **distance** - Distance entered by the user as a string
 */
export type EditPerformanceFormValues = z.input<typeof editPerformanceSchema>;

export type EditPerformanceFormData = z.output<typeof editPerformanceSchema>;

export type PerformanceSetFormValues =
  EditPerformanceFormValues['sets'][number];

export type PerformanceSetFormData = EditPerformanceFormData['sets'][number];

export type GetPerformancesResponse = {
  data: Performance[];
  total: number;
  nextCursor: string | null;
  hasMore: boolean;
};

export type GetPerformance = Performance & {
  exerciseId: string;
  exercise: {
    prCalculations: Exercise['prCalculations'];
  };
};

export type ScrollViewRef =
  NonNullable<React.ComponentProps<typeof ScrollView>['ref']> extends React.Ref<
    infer T
  >
    ? T
    : never;
