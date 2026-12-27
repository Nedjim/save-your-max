import { CursorPaginationParams } from '../types/common/api';
import { Exercise, PRCalculation } from '../types/exercises';
import {
  CreateExercisePayload,
  GetExercisesResponse,
} from '../types/exercises/api';
import { ExercisesSortType } from '../types/exercises/filters';
import { apiFetch } from './supabase';

export async function getExercises(
  params: CursorPaginationParams & {
    search?: string;
    sortBy?: ExercisesSortType;
    metrics?: PRCalculation[];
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

export const deleteExercise = async (id: string) => {
  return apiFetch<Exercise>({
    endpoint: `exercises/${id}`,
    method: 'DELETE',
  });
};
