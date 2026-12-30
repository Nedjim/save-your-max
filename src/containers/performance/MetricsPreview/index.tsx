import { useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import MetricsPreview from '../../common/MetricsPreview';
import { METRICS_PREVIEW_LAYOUT } from '@/src/constants/common/screen';
import {
  PREVIEW_ENTERING,
  PREVIEW_EXITING,
} from '@/src/constants/exercises/metrics';
import { METRICS_ORDER } from '@/src/schemas/exercises/create.schema';
import { Metric } from '@/src/types/exercises';
import { PerformanceFormControl } from '@/src/types/performances/forms';

type PerformanceMetricsPreviewProps = {
  control: PerformanceFormControl;
  metrics: Metric[];
};

export default function PerformanceMetricsPreview(
  props: PerformanceMetricsPreviewProps,
) {
  const { t } = useTranslation();
  const { control, metrics } = props;

  const sets =
    useWatch({
      control,
      name: 'sets',
    }) ?? [];

  const selected = new Set(metrics);

  const orderedMetrics = METRICS_ORDER.filter((metric) => selected.has(metric));

  const summaryMetrics: Record<Metric, number> = {
    WEIGHT: Math.max(0, ...sets.map((set) => Number(set.weight ?? 0))),
    REPS: sets.reduce((total, set) => total + Number(set.reps ?? 0), 0),
    DURATION: sets.reduce((total, set) => total + Number(set.duration ?? 0), 0),
    DISTANCE: sets.reduce((total, set) => total + Number(set.distance ?? 0), 0),
  };

  const count = orderedMetrics.length;

  return (
    <Animated.View
      entering={PREVIEW_ENTERING}
      exiting={PREVIEW_EXITING}
      layout={METRICS_PREVIEW_LAYOUT}
      style={styles.wrapper}
    >
      <MetricsPreview
        metrics={orderedMetrics}
        summaryMetrics={summaryMetrics}
        count={count}
        title={t('performances.metric_preview_title')}
        description={t('performances.metric_preview_description')}
        emptyStateDescription={t(
          'performances.metric_preview_empty_description',
        )}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
});
