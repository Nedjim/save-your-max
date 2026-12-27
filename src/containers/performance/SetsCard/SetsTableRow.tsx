import { StyleSheet, View } from 'react-native';
import DefaultText from '@/src/components/DefaultText';
import {
  ACCENT,
  BORDER,
  CARD_SECONDARY,
  MUTED,
  WHITE,
} from '@/src/constants/common/colors';
import { METRICS_CONFIG } from '@/src/constants/exercises/metric-theme';
import { PRCalculation } from '@/src/types/exercises';
import { Performance } from '@/src/types/performances';
import { PerformanceFieldsValue } from '@/src/types/performances/forms';
import { formatTableMetric } from '@/src/utils/performances/metrics';

type SetsTableRowProps = {
  set: Performance['sets'][number];
  index: number;
  metrics: PerformanceFieldsValue[];
  isLast: boolean;
};

export default function SetsTableRow(props: SetsTableRowProps) {
  const { set, index, metrics, isLast } = props;

  return (
    <View style={[styles.setTableRow, { borderBottomWidth: isLast ? 0 : 1 }]}>
      <View style={styles.setColumn}>
        <View style={styles.setValueContainer}>
          <DefaultText style={styles.setValue}>{index + 1}</DefaultText>
        </View>
      </View>

      {metrics.map((metric) => {
        const configKey = metric.toUpperCase() as PRCalculation;
        const config = METRICS_CONFIG[configKey];

        return (
          <View key={metric} style={styles.row}>
            <DefaultText style={styles.metric_value}>
              {formatTableMetric(metric, set[metric])}
            </DefaultText>

            {config.unit && (
              <DefaultText style={styles.metric_unit}>
                {config.unit}
              </DefaultText>
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  setTableRow: {
    minHeight: 55,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    borderBottomColor: BORDER,
  },
  setValue: {
    color: ACCENT,
    fontSize: 14,
    fontWeight: '700',
  },
  setValueContainer: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: CARD_SECONDARY,
  },
  row: {
    flex: 1,
    gap: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  setColumn: {
    width: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metric_value: {
    color: WHITE,
    fontSize: 17,
    fontWeight: '600',
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
  metric_unit: {
    color: MUTED,
    fontSize: 11,
    textAlign: 'center',
  },
});
