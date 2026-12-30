import { Ionicons } from '@expo/vector-icons';
import { useWatch } from 'react-hook-form';
import { StyleSheet, Text, View } from 'react-native';
import { formatDurationLabel, METRIC_CONFIG, toNumber } from './metrics';
import { performanceColors as c, sharedStyles } from './theme';
import type { PerformanceFormControl, PerformanceMetric } from './types';

export default function PerformanceRecap({
  control,
  metrics,
}: {
  control: PerformanceFormControl;
  metrics: PerformanceMetric[];
}) {
  const sets = useWatch({ control, name: 'sets' }) ?? [];
  return (
    <View style={[sharedStyles.card, styles.card]}>
      <View style={styles.header}>
        <Ionicons name="stats-chart-outline" size={24} color={c.primary} />
        <Text style={sharedStyles.title}>Récapitulatif</Text>
      </View>
      <View style={styles.row}>
        {metrics.map((metric, index) => {
          const values = sets
            .map((set) => toNumber(set?.[metric]))
            .filter((v): v is number => v !== undefined);
          const value = values.length
            ? metric === 'weight'
              ? Math.max(...values)
              : values.reduce((a, b) => a + b, 0)
            : undefined;
          const formatted =
            value === undefined
              ? '—'
              : metric === 'duration'
                ? formatDurationLabel(value)
                : `${value} ${metric === 'weight' ? 'kg' : metric === 'distance' ? 'm' : 'reps'}`;
          const label =
            metric === 'weight'
              ? 'Charge max.'
              : metric === 'duration'
                ? 'Durée totale'
                : metric === 'distance'
                  ? 'Distance totale'
                  : 'Total reps';
          return (
            <View
              key={metric}
              style={[styles.metric, index > 0 && styles.separator]}
            >
              <Ionicons
                name={METRIC_CONFIG[metric].icon}
                size={22}
                color={c.primary}
              />
              <Text style={styles.value} numberOfLines={1} adjustsFontSizeToFit>
                {formatted}
              </Text>
              <Text style={[sharedStyles.muted, { textAlign: 'center' }]}>
                {label}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: 16, borderColor: c.activeBorder },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  row: { flexDirection: 'row' },
  metric: {
    flex: 1,
    minWidth: 0,
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 4,
  },
  separator: { borderLeftWidth: 1, borderLeftColor: c.border },
  value: {
    color: c.text,
    fontSize: 17,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
});
