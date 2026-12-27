import { ExercisesSortType } from './exercises/filters';
import { PaginatedResponse } from './api';

/**
 * Represents required entry to create an exercise
 */
export type CreateExercisePayload = {
  title: string;
  prCalculations: PRCalculation[];
};

/**
 * Represents an exercise created by the user.
 *
 * - **id**: Unique identifier (UUID) of the exercise (primary key)
 * - **title**: Name of the exercise
 * - **createdAt**: Exercise creation date (ISO 8601 string)
 * - **updatedAt**: Last update date of the exercise (ISO 8601 string)
 * - **profileId**: Identifier of the associated profile (foreign key)
 * - **prCalculations**: List of performance metrics used to calculate personal records (PRs)
 *
 * @example
 * const exercise: Exercise = {
 *   id: "uuid-56",
 *   title: "Squat",
 *   createdAt: "2026-03-29T08:30:56.073Z",
 *   updatedAt: "2026-03-29T08:30:56.073Z",
 *   profileId: "uuid-profile-123",
 *   prCalculations: ["CHARGE"]
 * };
 */
export type Exercise = {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  profileId: string;
  prCalculations: PRCalculation[];
};

export type PRCalculation = 'CHARGE' | 'DURATION' | 'DISTANCE';

export type GetExercisesResponse = PaginatedResponse<Exercise>;

export type FindExercisesParams = {
  search?: string;
  take?: number;
  sortBy?: ExercisesSortType;
};
