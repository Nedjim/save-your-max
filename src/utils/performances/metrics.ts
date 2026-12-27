import { PERFORMANCE_FIELDS } from '../../constants/performances/metrics';
import { PRCalculation } from '../../types/exercises';
import { METRICS_CONFIG } from '@/src/constants/exercises/metric-theme';
import { Performance } from '@/src/types/performances';
import { PerformanceFieldsValue } from '@/src/types/performances/forms';

export const getPerformanceFields = (metric: PRCalculation) => {
  return PERFORMANCE_FIELDS[metric];
};

export const getMetricValue = (
  performance: Performance,
  metric: PRCalculation,
) => {
  const values = performance.sets
    .map((set) => {
      switch (metric) {
        case 'WEIGHT':
          return set.weight;
        case 'REPS':
          return set.reps;
        case 'DURATION':
          return set.duration;
        case 'DISTANCE':
          return set.distance;
      }
    })
    .filter((value) => value != null)
    .map(Number)
    .filter(Number.isFinite);

  if (!values.length) return '—';

  const max = Math.max(...values);

  if (metric === 'DURATION') {
    return formatDuration(max);
  }

  return `${formatNumber(max)} ${METRICS_CONFIG[metric].unit}`;
};

const formatNumber = (value: number) =>
  new Intl.NumberFormat('fr-FR', {
    maximumFractionDigits: 2,
  }).format(value);

const formatDuration = (seconds: number) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  if (hours > 0) {
    return `${hours} h ${minutes.toString().padStart(2, '0')}`;
  }

  if (minutes > 0) {
    return `${minutes} min ${
      remainingSeconds ? `${remainingSeconds} s` : ''
    }`.trim();
  }

  return `${remainingSeconds} s`;
};

export function formatTableMetric(
  metric: PerformanceFieldsValue,
  value: string | number | null | undefined,
): string {
  if (value == null || value === '') {
    return '—';
  }

  if (metric === 'duration') {
    return formatDuration(Number(value));
  }

  return String(value);
}
