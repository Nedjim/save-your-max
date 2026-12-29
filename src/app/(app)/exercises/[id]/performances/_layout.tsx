import { Stack } from 'expo-router';
import { DEFAULT_SCREEN_OPTIONS } from '@/src/constants/common/screen';

export default function PerformancesLayout() {
  return (
    <Stack
      screenOptions={{
        ...DEFAULT_SCREEN_OPTIONS,
        headerShown: false,
      }}
    >
      <Stack.Screen name="create" />
      <Stack.Screen name="[performanceId]" />
    </Stack>
  );
}
