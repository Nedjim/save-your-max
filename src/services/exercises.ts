import { CursorPaginationParams } from '../types/common/api';
import { Exercise, Metric } from '../types/exercises';
import {
  CreateExercisePayload,
  GetExercisesResponse,
  UpdateExercisePayload,
} from '../types/exercises/api';
import { ExercisesSortType } from '../types/exercises/filters';
import { apiFetch } from './supabase';

export async function getExercises(
  params: CursorPaginationParams & {
    search?: string;
    sortBy?: ExercisesSortType;
    metrics?: Metric[];
  },
) {
  return await apiFetch<GetExercisesResponse>({
    endpoint: 'exercises',
    method: 'GET',
    params,
  });
}

export const getExercise = async (id: string) => {
  return apiFetch<Exercise>({
    endpoint: `exercises/${id}`,
    method: 'GET',
  });
};

export const createExercise = (payload: CreateExercisePayload) => {
  return apiFetch<Exercise, CreateExercisePayload>({
    endpoint: 'exercises',
    method: 'POST',
    body: { ...payload },
  });
};

export const updateExercise = (id: string, payload: UpdateExercisePayload) => {
  return apiFetch<Exercise, UpdateExercisePayload>({
    endpoint: `exercises/${id}`,
    method: 'PATCH',
    body: { ...payload },
  });
};

export const deleteExercise = async (id: string) => {
  return apiFetch<Exercise>({
    endpoint: `exercises/${id}`,
    method: 'DELETE',
  });
};
