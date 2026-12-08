import { Stack } from 'expo-router';
import {
  CHILD_SCREEN_OPTIONS,
  DEFAULT_SCREEN_OPTIONS,
} from '@/src/constants/screen';

export const unstable_settings = {
  anchor: 'index',
};

export default function PerformancesLayout() {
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
        name="create"
        options={{
          ...CHILD_SCREEN_OPTIONS,
          headerTitle: 'Ajouter une performance',
        }}
      />
    </Stack>
  );
}
