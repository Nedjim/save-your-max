import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import { METRICS_CONFIG } from '@/src/constants/exercises/metric-theme';
import { PRCalculation } from '@/src/types/exercises';

type MetricTagProps = {
  metric: PRCalculation;
};

const MetricTag = (props: MetricTagProps) => {
  const { t } = useTranslation();

  const { metric } = props;

  const config = METRICS_CONFIG[metric];
  const label = t(`metrics.${metric.toLowerCase()}`);

  return (
    <View
      key={metric}
      style={[
        styles.metric,
        {
          backgroundColor: config.backgroundColor,
        },
      ]}
    >
      <Ionicons name={config.icon} size={13} color={config.color} />
      <Text style={[styles.metricLabel, { color: config.color }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  metric: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 6,
  },
  metricLabel: {
    fontSize: 11,
    fontWeight: '500',
  },
});

export default MetricTag;
