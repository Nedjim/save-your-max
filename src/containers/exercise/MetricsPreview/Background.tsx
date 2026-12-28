import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { ACCENT } from '@/src/constants/common/colors';

const BAR_HEIGHTS = [18, 31, 45, 60, 76];

const ANIMATION_CONFIG = {
  duration: 750,
  easing: Easing.out(Easing.cubic),
  reduceMotion: ReduceMotion.System,
};

export default function MetricPreviewBackground() {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(1, ANIMATION_CONFIG);
  }, [progress]);

  const animatedStyle = useAnimatedStyle(() => {
    const value = progress.value;

    return {
      opacity: 0.72 + value * 0.28,
      transform: [
        { translateY: (1 - value) * 12 },
        { scale: 0.96 + value * 0.04 },
      ],
    };
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.container, animatedStyle]}
    >
      {BAR_HEIGHTS.map((height) => (
        <View
          key={height}
          style={[
            styles.bar,
            {
              height,
              backgroundColor: ACCENT,
            },
          ]}
        />
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 64,
    right: 12,
    width: 106,
    height: 76,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 9,
    opacity: 0.18,
  },
  bar: {
    width: 14,
    borderRadius: 6,
  },
});
