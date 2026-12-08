import { CreateExercisePayload, Exercise } from '../types';
import { apiFetch } from './supabase';

export async function getExercises() {
  return await apiFetch<Exercise[]>({ endpoint: 'exercises', method: 'GET' });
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
