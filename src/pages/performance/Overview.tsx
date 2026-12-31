import { useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import Wrapper from '../../components/Wrapper';
import Error from '@/src/components/Error';
import Loader from '@/src/components/Loader';
import DetailHeader from '@/src/containers/performance/Header';
import LastUpdate from '@/src/containers/performance/LastUpdate';
import DetailSetsCard from '@/src/containers/performance/SetsCard';
import DetailSummary from '@/src/containers/performance/Summary';
import { usePerformance } from '@/src/hooks/performances';
import { getPerformanceFields } from '@/src/utils/performances/metrics';

export default function PerformanceOverviewPage() {
  const { t } = useTranslation();

  const { id: exerciseId, performanceId } = useLocalSearchParams<{
    id: string;
    performanceId: string;
  }>();

  const { data, isPending, isError } = usePerformance(
    exerciseId,
    performanceId,
  );

  if (isPending) {
    return <Loader />;
  }

  if (isError) {
    return <Error message={t('performances.load_error')} />;
  }

  if (!data) {
    return <Error message={t('performances.not_found')} />;
  }

  const performance = { ...data };

  const { exercise, sets, restBetweenSets, updatedAt } = performance;
  const exerciseMetrics = exercise.metrics;

  const metrics = exerciseMetrics.flatMap((metric) =>
    getPerformanceFields(metric),
  );

  return (
    <Wrapper>
      <View style={styles.history}>
        <DetailHeader exerciseTitle={exercise.title} />
        <DetailSummary sets={sets} restBetweenSets={restBetweenSets} />
        <DetailSetsCard sets={sets} metrics={metrics} />
        <LastUpdate date={updatedAt} />
      </View>
    </Wrapper>
  );
}

const styles = StyleSheet.create({
  history: {
    flex: 1,
    gap: 16,
  },
});
