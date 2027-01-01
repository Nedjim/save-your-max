import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { useLocalSearchParams } from 'expo-router';
import {
  createExercise,
  deleteExercise,
  getExercise,
  getExercises,
  updateExercise,
} from '../services/exercises';
import { Metric } from '../types/exercises';
import { ExercisesSortType } from '../types/exercises/filters';
import { UpdateExercisePayload } from '../types/exercises/api';

export const DEFAULT_TAKE = 10;

export function useExercises(
  search: string,
  sortBy: ExercisesSortType,
  metrics: Metric[],
) {
  return useInfiniteQuery({
    queryKey: ['exercises', { search, sortBy, metrics }],
    queryFn: ({ pageParam }) =>
      getExercises({
        cursor: pageParam,
        take: DEFAULT_TAKE,
        search,
        sortBy,
        metrics,
      }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    placeholderData: keepPreviousData,
  });
}

export function useExercise(id: string) {
  const query = useQuery({
    queryKey: ['exercise', id],
    queryFn: () => getExercise(id),
    enabled: !!id,
  });

  return query;
}

export function useCreateExercise() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createExercise,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['exercises'],
      });
    },
  });
}

export function useUpdateExercise(exerciseId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateExercisePayload) =>
      updateExercise(exerciseId, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['exercises'],
      });

      await queryClient.invalidateQueries({
        queryKey: ['exercise', exerciseId],
      });
    },
  });
}

export function useDeleteExercises() {
  return useMutation({
    mutationFn: (id: string) => deleteExercise(id),
  });
}

export function useExerciseNameParams() {
  const { name } = useLocalSearchParams<{ name: string }>();

  return name?.replace(/_+/g, ' ');
}
