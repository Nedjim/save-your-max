import { Stack } from 'expo-router';
import { DEFAULT_SCREEN_OPTIONS } from '@/src/constants/screen';

export default function PerformancesLayout() {
  return (
    <Stack
      screenOptions={{
        ...DEFAULT_SCREEN_OPTIONS,
        animation: 'none',
        headerShown: false,
      }}
    >
      <Stack.Screen name="create" />
      <Stack.Screen name="[performanceId]" />
    </Stack>
  );
}
