import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import {
  createPerformance,
  deletePerformance,
  getPerformance,
  getPerformances,
  updatePerformance,
} from '../services/performances';
import {
  CreatePerformancePayload,
  UpdatePerformancePayload,
} from '../types/performances/api';
import { PerformancesSortType } from '../types/performances/filters';

export const DEFAULT_TAKE = 10;

export function usePerformances(
  exerciseId: string,
  sortBy: PerformancesSortType,
) {
  return useInfiniteQuery({
    queryKey: ['exercises', 'performances', exerciseId, sortBy],
    queryFn: ({ pageParam }) =>
      getPerformances(exerciseId, {
        cursor: pageParam,
        take: DEFAULT_TAKE,
        sortBy,
      }),
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    placeholderData: keepPreviousData,
    initialPageParam: undefined as string | undefined,
    enabled: !!exerciseId,
  });
}

export function usePerformance(exerciseId: string, performanceId: string) {
  return useQuery({
    queryKey: ['exercises', 'performances', exerciseId, performanceId],
    queryFn: () => getPerformance(exerciseId, performanceId),
    enabled: !!exerciseId && !!performanceId,
  });
}

export function useCreatePerformance(exerciseId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreatePerformancePayload) =>
      createPerformance(payload, exerciseId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['exercises', 'performances', exerciseId],
      });
    },
  });
}

export function useUpdatePerformance(
  exerciseId: string,
  performanceId: string,
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdatePerformancePayload) =>
      updatePerformance(performanceId, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['exercises', 'performances', exerciseId],
      });
      await queryClient.invalidateQueries({
        queryKey: ['exercises', 'performances', exerciseId, performanceId],
      });
    },
  });
}

export function useDeletePerformance(
  exerciseId: string,
  performanceId: string,
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => deletePerformance(performanceId),
    onSuccess: async () => {
      queryClient.removeQueries({
        queryKey: ['exercises', 'performances', exerciseId, performanceId],
        exact: true,
      });

      await queryClient.invalidateQueries({
        queryKey: ['exercises', 'performances', exerciseId],
      });
    },
  });
}
