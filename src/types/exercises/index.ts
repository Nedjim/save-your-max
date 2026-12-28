import { METRIC_UNITS } from '@/src/constants/exercises/metrics';

/**
 * Represents an exercise created by the user.
 *
 * - **id**: Unique identifier (UUID) of the exercise (primary key)
 * - **title**: Name of the exercise
 * - **createdAt**: Exercise creation date (ISO 8601 string)
 * - **updatedAt**: Last update date of the exercise (ISO 8601 string)
 * - **profileId**: Identifier of the associated profile (foreign key)
 * - **metrics**: List of performance metrics used to calculate personal records (PRs)
 *
 * @example
 * const exercise: Exercise = {
 *   id: "uuid-56",
 *   title: "Squat",
 *   createdAt: "2026-03-29T08:30:56.073Z",
 *   updatedAt: "2026-03-29T08:30:56.073Z",
 *   profileId: "uuid-profile-123",
 *   metrics: ["CHARGE"]
 * };
 */
export type Exercise = {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  profileId: string;
  metrics: Metric[];
};

export type Metric = 'WEIGHT' | 'DURATION' | 'DISTANCE' | 'REPS';

export type Unit = (typeof METRIC_UNITS)[Metric];
