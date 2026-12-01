import { useInfiniteQuery, useMutation } from '@tanstack/react-query';
import {
  createPerformance,
  deletePerformance,
  getPerformances,
  updatePerformance,
} from '../services/performances';
import { DEFAULT_TAKE } from '../utils/performances';
import { CreatePerformancePayload, UpdatePerformancePayload } from '../types';

export function usePerformances(exerciseId: string) {
  return useInfiniteQuery({
    queryKey: ['exercises', 'performances', exerciseId],

    queryFn: ({ pageParam }) =>
      getPerformances(exerciseId, {
        cursor: pageParam,
        take: DEFAULT_TAKE,
      }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    enabled: !!exerciseId,
  });
}

export function useCreatePerformance() {
  return useMutation({
    mutationFn: (payload: CreatePerformancePayload & { exerciseId: string }) =>
      createPerformance(payload),
  });
}

export function useUpdatePerformance() {
  return useMutation({
    mutationFn: (payload: UpdatePerformancePayload) =>
      updatePerformance(payload),
  });
}

export function useDeletePerformance() {
  return useMutation({
    mutationFn: (performanceId: string) => deletePerformance(performanceId),
  });
}
