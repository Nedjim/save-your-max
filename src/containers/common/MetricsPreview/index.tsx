import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import {
  BORDER_TEAL,
  DEEP_TEAL,
  LIGHT_SLATE,
} from '@/src/constants/common/colors';
import { METRICS_PREVIEW_LAYOUT } from '@/src/constants/common/screen';
import { Metric } from '@/src/types/exercises';
import MetricPreviewBackground from './Background';
import MetricPreviewCard from './Card';
import MetricPreviewEmpty from './EmptyState';
import MetricPreviewHeader from './Header';
import { formatDuration } from 'patine-ui';

type MetricsPreviewProps = {
  metrics: Metric[];
  count: number;
  title: string;
  description: string;
  emptyStateDescription: string;
  shouldDisplayRecord?: boolean;
  summaryMetrics?: Record<Metric, number>;
};

export default function MetricsPreview(props: MetricsPreviewProps) {
  const {
    metrics,
    count,
    title,
    description,
    emptyStateDescription,
    shouldDisplayRecord,
    summaryMetrics,
  } = props;

  return (
    <View style={styles.container}>
      <MetricPreviewBackground />

      <View style={styles.content}>
        <MetricPreviewHeader count={count} title={title} />

        <Animated.Text style={styles.description}>{description}</Animated.Text>

        <Animated.View layout={METRICS_PREVIEW_LAYOUT} style={styles.grid}>
          {count === 0 ? (
            <MetricPreviewEmpty description={emptyStateDescription} />
          ) : (
            metrics.map((metric) => {
              const value = summaryMetrics?.[metric];
              const formattedValue =
              metric === 'DURATION' && value !== undefined
                ? formatDuration(value)
                : value;
          

              return (
                <MetricPreviewCard
                  key={metric}
                  metric={metric}
                  value={formattedValue}
                  shouldDisplayRecord={shouldDisplayRecord}
                />
              );
            })
          )}
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: DEEP_TEAL,
    borderWidth: 1,
    borderColor: BORDER_TEAL,
    borderRadius: 12,
    padding: 16,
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
