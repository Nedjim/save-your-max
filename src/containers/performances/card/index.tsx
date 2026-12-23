import { AntDesign } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { DEFAULT_CONTAINER_BACKGROUND, WHITE } from '@/src/constants/colors';
import { Performance } from '@/src/types';
import Fields from './fields';

type PerformanceCardProps = {
  performance: Performance;
};

export default function PerformanceCard(props: PerformanceCardProps) {
  const { performance } = props;

  return (
    <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.card}>
      <Fields performance={performance} />
      <View style={styles.actions}>
        <AntDesign name="right" size={16} color={WHITE} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: DEFAULT_CONTAINER_BACKGROUND,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    paddingBottom: 8,
    borderRadius: 12,
    marginBottom: 8,
  },
  actions: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
});
