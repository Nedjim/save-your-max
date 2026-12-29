import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import {
  ACCENT,
  AMBER,
  BORDER_BLUE_TEAL,
  DARK_BLUE_TEAL,
  WHITE,
} from '@/src/constants/common/colors';
import { CARD_ENTERING, CARD_EXITING } from '@/src/constants/common/screen';
import {
  LAYOUT,
  METRIC_UNITS,
  PREVIEW_VALUES,
} from '@/src/constants/exercises/metrics';
import { METRICS_CONFIG } from '@/src/constants/exercises/theme';
import { Metric } from '@/src/types/exercises';

type MetricPreviewCardProps = {
  metric: Metric;
};

export default function MetricPreviewCard({ metric }: MetricPreviewCardProps) {
  const { t } = useTranslation();

  const config = METRICS_CONFIG[metric];
  const value = PREVIEW_VALUES[metric];
  const unit = METRIC_UNITS[metric];
  const label = t(`exercises.metric_preview_${metric.toLowerCase()}_max`);

  return (
    <Animated.View
      key={metric}
      collapsable={false}
      entering={CARD_ENTERING}
      exiting={CARD_EXITING}
      layout={LAYOUT}
      style={styles.gridItem}
    >
      <View style={styles.metricCard}>
        <View style={styles.metricHeader}>
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: config.backgroundColor },
            ]}
          >
            <Ionicons name={config.icon} size={22} color={config.color} />
          </View>
          <Text style={styles.metricTitle}>{label}</Text>
        </View>

        <View style={styles.valueRow}>
          <Text style={styles.value}>{value}</Text>
          <Text style={styles.unit}>{unit}</Text>
        </View>

        <View style={styles.recordRow}>
          <Ionicons name="trophy" size={13} color={AMBER} />
          <Text style={styles.recordText}>
            {t('exercises.metric_preview_personal_record')}
          </Text>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  metricCard: {
    flex: 1,
    minWidth: 0,
    gap: 12,
    backgroundColor: DARK_BLUE_TEAL,
    borderWidth: 1,
    borderColor: BORDER_BLUE_TEAL,
    borderRadius: 16,
    padding: 12,
    minHeight: 140,
  },
  metricHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconContainer: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricTitle: {
    flex: 1,
    color: WHITE,
    fontSize: 13,
    fontWeight: '500',
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  value: {
    color: WHITE,
    fontSize: 26,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  unit: {
    color: WHITE,
    fontSize: 13,
  },
  recordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  recordText: {
    flex: 1,
    color: ACCENT,
    fontSize: 11,
    fontWeight: '600',
  },
  gridItem: {
    width: '50%',
    paddingHorizontal: 5,
  },
});
