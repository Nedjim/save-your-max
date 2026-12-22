import {
  CreatePerformancePayload,
  GetPerformance,
  GetPerformancesResponse,
  Performance,
  UpdatePerformancePayload,
} from '@/src/types';
import { apiFetch } from './supabase';

type CursorPaginationParams = {
  cursor?: string;
  take?: number;
};

export async function getPerformances(
  exerciseId: string,
  params: CursorPaginationParams,
) {
  return await apiFetch<GetPerformancesResponse>({
    endpoint: `exercises/${exerciseId}/performances`,
    method: 'GET',
    params,
  });
}

export async function getPerformance(
  exerciseId: string,
  performanceId: string,
) {
  return await apiFetch<GetPerformance>({
    endpoint: `exercises/${exerciseId}/performances/${performanceId}`,
    method: 'GET',
  });
}

export async function createPerformance(
  payload: CreatePerformancePayload,
  exerciseId: string,
) {
  return await apiFetch<Performance, CreatePerformancePayload>({
    endpoint: `exercises/${exerciseId}/performances`,
    method: 'POST',
    body: { ...payload },
  });
}

export async function updatePerformance(
  id: string,
  payload: UpdatePerformancePayload,
) {
  return await apiFetch<Performance>({
    endpoint: `performances/${id}`,
    method: 'PATCH',
    body: {
      ...payload,
    },
  });
}

export async function deletePerformance(id: string) {
  return await apiFetch<Performance>({
    endpoint: `performances/${id}`,
    method: 'DELETE',
  });
}
