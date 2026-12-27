import { CursorPaginationParams } from '../types/common/api';
import { Performance } from '../types/performances';
import {
  CreatePerformancePayload,
  GetPerformancesResponse,
  UpdatePerformancePayload,
} from '../types/performances/api';
import { PerformancesSortType } from '../types/performances/filters';
import { apiFetch } from './supabase';

export async function getPerformances(
  exerciseId: string,
  params: CursorPaginationParams & {
    sortBy?: PerformancesSortType;
  },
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
  return await apiFetch<Performance>({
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
