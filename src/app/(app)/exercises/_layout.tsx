import { Stack, useLocalSearchParams, useSegments } from 'expo-router';
import { useTranslation } from 'react-i18next';
import {
  CHILD_SCREEN_OPTIONS,
  DEFAULT_SCREEN_OPTIONS,
} from '@/src/constants/screen';
import { useExercise } from '@/src/hooks/exercises';

export const unstable_settings = {
  anchor: 'index',
};

const EDIT_ROUTES = ['create', 'edit'];

export default function ExercisesLayout() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: exercise } = useExercise(id);
  const { t } = useTranslation();

  const segments = useSegments();

  const isEditPerformance = segments.some((s) => EDIT_ROUTES.includes(s));

  return (
    <Stack
      screenOptions={{
        ...DEFAULT_SCREEN_OPTIONS,
        animation: 'none',
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          headerTitle: '',
        }}
      />
      <Stack.Screen
        name="create"
        options={{
          ...CHILD_SCREEN_OPTIONS,
          title: t('exercises.create_page_title'),
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          ...CHILD_SCREEN_OPTIONS,
          title: exercise?.title,
          headerBackVisible: !isEditPerformance,
          headerBackTitle: isEditPerformance
            ? ''
            : t('exercises.navigation_title'),
          headerBackTitleStyle: {
            fontSize: 12,
          },
        }}
      />
    </Stack>
  );
}
