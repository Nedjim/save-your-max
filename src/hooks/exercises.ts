import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useLocalSearchParams } from 'expo-router';
import {
  createExercise,
  deleteExercise,
  getExercise,
  getExercises,
} from '../services/exercises';

export function useExercises() {
  const query = useQuery({
    queryKey: ['exercises'],
    queryFn: getExercises,
  });

  return query;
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
