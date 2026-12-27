import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { ICE_WHITE } from '@/src/constants/common/colors';
import { METRICS_CONFIG } from '@/src/constants/exercises/metric-theme';
import { PRCalculation } from '@/src/types/exercises';
import { Performance } from '@/src/types/performances';
import { getMetricValue } from '@/src/utils/performances/metrics';

type CardMetricsProps = {
  metrics: PRCalculation[];
  performance: Performance;
};

export default function CardMetrics(props: CardMetricsProps) {
  const { metrics, performance } = props;

  return (
    <View style={styles.metrics}>
      {metrics.map((metric) => {
        const config = METRICS_CONFIG[metric];

        return (
          <View key={metric} style={styles.metric}>
            <Ionicons name={config.icon} size={14} color={config.color} />

            <Text style={styles.metricValue}>
              {getMetricValue(performance, metric)}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  metrics: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 12,
  },

  metric: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  metricValue: {
    fontSize: 13,
    fontWeight: '600',
    color: ICE_WHITE,
  },
});
