import { Control, useWatch } from 'react-hook-form';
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
import {
  EditExerciseFormData,
  EditExerciseFormValues,
} from '@/src/types/exercises/forms';
import MetricPreviewNote from './Note';

type ExerciseMetricsPreviewProps = {
  control: Control<EditExerciseFormValues, unknown, EditExerciseFormData>;
};

export default function ExerciseMetricsPreview(
  props: ExerciseMetricsPreviewProps,
) {
  const { t } = useTranslation();
  const { control } = props;

  const metrics = useWatch({
    control,
    name: 'metrics',
  });

  const selected = new Set(metrics);
  const orderedMetrics = METRICS_ORDER.filter((metric) => selected.has(metric));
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
        count={count}
        title={t('exercises.metric_preview_title')}
        description={t('exercises.metric_preview_description')}
        emptyStateDescription={t('exercises.metric_preview_empty_description')}
        shouldDisplayRecord={true}
      />
      <MetricPreviewNote />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
});
