import { StyleSheet, Text, View } from 'react-native';
import {
  BORDER,
  BORDER_SUBTLE,
  CARD,
  ICE_WHITE,
} from '@/src/constants/common/colors';
import { Performance } from '@/src/types/performances';
import { GetPerformancesResponse } from '@/src/types/performances/api';
import EditExerciseButton from './EditExerciseButton';
import ExerciseIcon from './ExerciseIcon';
import MetricTag from './MetricTag';
import Statistic from './Statistic';

type PerformanceSummaryProps = {
  exercise: GetPerformancesResponse['exercise'];
  performances: Performance[];
  total: number;
};

export default function PerformanceSummary(props: PerformanceSummaryProps) {
  const { exercise, performances, total } = props;
  const { title, metrics } = exercise;

  return (
    <View style={styles.container}>
      <View style={styles.exerciseCard}>
        <View style={styles.exerciseHeader}>
          <ExerciseIcon metrics={metrics} />
          <View style={styles.exerciseInfo}>
            <View style={styles.titleRow}>
              <Text style={styles.exerciseTitle}>{title}</Text>
              <EditExerciseButton />
            </View>
            <View style={styles.metrics}>
              {metrics.map((metric) => (
                <MetricTag metric={metric} key={metric} />
              ))}
            </View>
          </View>
        </View>
        <View style={styles.separator} />
        <Statistic total={total} performances={performances} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  exerciseCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    backgroundColor: CARD,
    borderColor: BORDER,
  },
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  titleRow: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  exerciseInfo: {
    flex: 1,
    gap: 8,
  },
  exerciseTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: ICE_WHITE,
  },
  metrics: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
  },
  separator: {
    height: 1,
    backgroundColor: BORDER_SUBTLE,
    marginVertical: 16,
  },
});
