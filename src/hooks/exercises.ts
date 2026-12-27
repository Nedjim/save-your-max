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
} from '../services/exercises';
import { PRCalculation } from '../types/exercises';
import { ExercisesSortType } from '../types/exercises/filters';

export const DEFAULT_TAKE = 10;

export function useExercises(
  search: string,
  sortBy: ExercisesSortType,
  metrics: PRCalculation[],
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

export function useDeleteExercises() {
  return useMutation({
    mutationFn: (id: string) => deleteExercise(id),
  });
}

export function useExerciseNameParams() {
  const { name } = useLocalSearchParams<{ name: string }>();

  return name?.replace(/_+/g, ' ');
}
