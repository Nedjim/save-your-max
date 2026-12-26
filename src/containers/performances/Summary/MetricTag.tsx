import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { METRIC_CONFIG } from '@/src/constants/metric-theme';
import { PRCalculation } from '@/src/types';

type MetricTagProps = {
  metric: PRCalculation;
};

const MetricTag = (props: MetricTagProps) => {
  const { metric } = props;

  const config = METRIC_CONFIG[metric];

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

      <Text style={[styles.metricLabel, { color: config.color }]}>
        {config.label}
      </Text>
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
