import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';
import { BORDER_SUBTLE, CARD, CONNECTOR } from '@/src/constants/common/colors';
import { PRCalculation } from '@/src/types/exercises';
import { Performance } from '@/src/types/performances';
import CardMainDate from './MainDate';
import CardMetadata from './Metadata';
import CardMetrics from './Metrics';

type PerformanceCardProps = {
  performance: Performance;
  metrics: PRCalculation[];
  onPress: () => void;
};

export default function PerformanceCard(props: PerformanceCardProps) {
  const { performance, metrics, onPress } = props;
  const { date, sets, restBetweenSets } = performance;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <CardMainDate date={date} />
      <View style={styles.dateSeparator} />

      <View style={styles.content}>
        <CardMetadata date={date} sets={sets} rest={restBetweenSets} />
        <CardMetrics metrics={metrics} performance={performance} />
      </View>

      <Ionicons name="chevron-forward" size={17} color={CONNECTOR} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER_SUBTLE,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 12,
  },
  pressed: {
    opacity: 0.7,
  },
  dateSeparator: {
    width: 1,
    height: 38,
    backgroundColor: BORDER_SUBTLE,
  },
  content: {
    flex: 1,
    gap: 7,
  },
});
