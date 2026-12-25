import { StyleSheet, View } from 'react-native';
import { Performance } from '@/src/types/performance';
import { getPerformanceFields } from '@/src/utils/performances';
import DetailHeader from './Header';
import LastUpdate from './LastUpdate';
import DetailSetsCard from './SetsCard';
import DetailSummary from './Summary';

type PerformanceDetailProps = {
  performance: Performance;
};

export default function PerformanceDetail(props: PerformanceDetailProps) {
  const { performance } = props;
  const { exercise, sets, restBetweenSets, updatedAt } = performance;
  const { prCalculations } = exercise;

  const metrics = prCalculations.flatMap((metric) =>
    getPerformanceFields(metric),
  );

  return (
    <View style={styles.content}>
      <DetailHeader exerciseTitle={exercise.title} />
      <DetailSummary sets={sets} restBetweenSets={restBetweenSets} />
      <DetailSetsCard sets={sets} metrics={metrics} />
      <LastUpdate date={updatedAt} />
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    gap: 28,
  },
});
