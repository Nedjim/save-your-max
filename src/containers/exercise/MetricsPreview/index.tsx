import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import {
  BORDER_TEAL,
  DEEP_TEAL,
  LIGHT_SLATE,
} from '@/src/constants/common/colors';
import { LAYOUT, PREVIEW_ENTERING } from '@/src/constants/exercises/metrics';
import { METRICS_ORDER } from '@/src/schemas/exercises/create.schema';
import { Metric } from '@/src/types/exercises';
import MetricPreviewBackground from './Background';
import MetricPreviewCard from './Card';
import MetricPreviewEmpty from './EmptyState';
import MetricPreviewHeader from './Header';
import MetricPreviewNote from './Note';

type Props = {
  metrics: Metric[];
};

export default function MetricsPreview({ metrics }: Props) {
  const { t } = useTranslation();

  const selected = new Set(metrics);
  const orderedMetrics = METRICS_ORDER.filter((metric) => selected.has(metric));
  const count = orderedMetrics.length;

  return (
    <Animated.View
      entering={PREVIEW_ENTERING}
      layout={LAYOUT}
      style={styles.wrapper}
    >
      <View style={styles.container}>
        <MetricPreviewBackground />
        <View style={styles.content}>
          <MetricPreviewHeader count={count} />

          <Animated.Text style={styles.description}>
            {t('exercises.metric_preview_description')}
          </Animated.Text>

          <Animated.View layout={LAYOUT} style={styles.grid}>
            {count === 0 ? (
              <MetricPreviewEmpty />
            ) : (
              orderedMetrics.map((metric) => (
                <MetricPreviewCard metric={metric} key={metric} />
              ))
            )}
          </Animated.View>
        </View>
      </View>
      <MetricPreviewNote />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  container: {
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: DEEP_TEAL,
    borderWidth: 1,
    borderColor: BORDER_TEAL,
    borderRadius: 20,
    padding: 14,
  },
  content: {
    zIndex: 1,
  },
  description: {
    color: LIGHT_SLATE,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 6,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 10,
    marginTop: 28,
    marginHorizontal: -5,
  },
});
