import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import {
  CHILD_SCREEN_OPTIONS,
  DEFAULT_SCREEN_OPTIONS,
} from '@/src/constants/common/screen';

export const unstable_settings = {
  anchor: 'index',
};

export default function ExercisesLayout() {
  const { t } = useTranslation();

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
          ...CHILD_SCREEN_OPTIONS,
          title: t('exercises.navigation_title'),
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
          headerShown: false,
        }}
      />
    </Stack>
  );
}
