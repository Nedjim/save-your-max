import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import Animated, { FadeInDown, ReduceMotion } from 'react-native-reanimated';
import SetsCard from '../../Card/Sets';
import PerformanceMetricsPreview from '../../MetricsPreview';
import FormSectionTitle from '@/src/containers/common/FormSectionTitle';
import ExerciseCard from '@/src/containers/exercise/Card';
import { Exercise } from '@/src/types/exercises';
import type {
  EditPerformanceFormValues,
  PerformanceFormControl,
  PerformanceMetric,
} from '@/src/types/performances/forms';
import PerformanceDateField from './PerformanceDateField';
import PerformanceRestField from './PerformanceRestField';

type PerformanceControllersProps = {
  control: PerformanceFormControl;
  metrics: PerformanceMetric[];
  exercise: Exercise;
  emptySet: EditPerformanceFormValues['sets'][number];
  locale?: string;
};

export default function PerformanceControllers(
  props: PerformanceControllersProps,
) {
  const { t } = useTranslation();
  const { control, metrics, exercise, emptySet, locale } = props;

  return (
    <Animated.View
      entering={FadeInDown.duration(260).reduceMotion(ReduceMotion.System)}
      style={styles.container}
    >
      <ExerciseCard exercise={exercise} />
      <PerformanceDateField control={control} locale={locale} />
      <FormSectionTitle
        title={t('performances.card_sets_section_title')}
        icon="layers-outline"
      />
      <PerformanceRestField control={control} />
      <SetsCard control={control} metrics={metrics} emptySet={emptySet} />
      <PerformanceMetricsPreview control={control} metrics={exercise.metrics} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
});
