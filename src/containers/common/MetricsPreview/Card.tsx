import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import CardIcon from '@/src/components/Card/Icon';
import {
  ACCENT,
  AMBER,
  BORDER_BLUE_TEAL,
  DARK_BLUE_TEAL,
  WHITE,
} from '@/src/constants/common/colors';
import {
  CARD_ENTERING,
  CARD_EXITING,
  METRICS_PREVIEW_LAYOUT,
} from '@/src/constants/common/screen';
import {
  METRIC_UNITS,
  PREVIEW_VALUES,
} from '@/src/constants/exercises/metrics';
import { METRICS_CONFIG } from '@/src/constants/exercises/theme';
import { Metric } from '@/src/types/exercises';

type MetricPreviewCardProps = {
  metric: Metric;
  value?: number | string;
  shouldDisplayRecord?: boolean;
};

export default function MetricPreviewCard(props: MetricPreviewCardProps) {
  const { t } = useTranslation();
  const { metric, value, shouldDisplayRecord = false } = props;

  const { backgroundColor, color, icon, translateKey } = METRICS_CONFIG[metric];
  const displayValue = value ?? PREVIEW_VALUES[metric];
  const unit = METRIC_UNITS[metric];

  const label = t(`${translateKey}_preview_card_title`);
  const showMetricUnit = metric !== 'DURATION' || !value;

  return (
    <Animated.View
      collapsable={false}
      entering={CARD_ENTERING}
      exiting={CARD_EXITING}
      layout={METRICS_PREVIEW_LAYOUT}
      style={styles.gridItem}
    >
      <View style={styles.card}>
        <View style={styles.metricHeader}>
          <CardIcon
            backgroundColor={backgroundColor}
            color={color}
            icon={icon}
          />
          <Text style={styles.metricTitle}>{label}</Text>
        </View>

        <View style={styles.valueRow}>
          <Text style={styles.value}>{displayValue}</Text>
          {showMetricUnit && <Text style={styles.unit}>{unit}</Text>}
        </View>

        {shouldDisplayRecord && (
          <View style={styles.recordRow}>
            <Ionicons name="trophy" size={13} color={AMBER} />
            <Text style={styles.recordText}>
              {t('metrics.personal_record')}
            </Text>
          </View>
        )}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  gridItem: {
    width: '50%',
    paddingHorizontal: 5,
  },
  card: {
    flex: 1,
    gap: 12,
    minWidth: 0,
    padding: 16,
    borderWidth: 1,
    borderRadius: 12,
    backgroundColor: DARK_BLUE_TEAL,
    borderColor: BORDER_BLUE_TEAL,
  },
  metricHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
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
    fontSize: 16,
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
});
