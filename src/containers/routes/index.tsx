import { Stack } from 'expo-router';
import { StyleSheet } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import Loader from '@/src/components/Loader';
import { DEFAULT_SCREEN_OPTIONS } from '@/src/constants/common/screen';
import { useSupabaseSession } from '@/src/hooks/auth';

function RootNavigator() {
  const { data: session, isLoading } = useSupabaseSession();

  if (isLoading) {
    return <Loader />;
  }

  return (
    <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.content}>
      <Stack screenOptions={{ ...DEFAULT_SCREEN_OPTIONS, headerShown: false }}>
        <Stack.Protected guard={!!session}>
          <Stack.Screen name="(app)" />
        </Stack.Protected>
        <Stack.Protected guard={!session}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>
      </Stack>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
});

export default RootNavigator;
