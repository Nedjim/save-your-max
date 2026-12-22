import { Stack, useSegments } from 'expo-router';
import { useTranslation } from 'react-i18next';
import {
  CHILD_SCREEN_OPTIONS,
  DEFAULT_SCREEN_OPTIONS,
} from '@/src/constants/screen';

export default function PerformancesLayout() {
  const { t } = useTranslation();

  const segments = useSegments();

  const isEditPerformance = segments.some((s) => s === 'edit');
  const isCreatePerformance = segments.some((s) => s === 'create');

  let title = '';

  if (isEditPerformance) {
    title = t('performances.edit_page_title');
  }

  if (isCreatePerformance) {
    title = t('performances.create_page_title');
  }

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
          headerTitle: '',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="performances"
        options={{
          ...CHILD_SCREEN_OPTIONS,
          title,
        }}
      />
    </Stack>
  );
}
