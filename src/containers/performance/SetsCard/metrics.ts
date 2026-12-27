import { Ionicons } from '@expo/vector-icons';
import { formatDuration } from 'patine-ui';
import { PerformanceFieldsValue } from '@/src/types/performances/forms';

type Metric = {
  unit: string;
  icon: keyof typeof Ionicons.glyphMap;
};

const METRICS: { [key in PerformanceFieldsValue]: Metric } = {
  weight: {
    unit: 'kg',
    icon: 'barbell-outline',
  },
  reps: {
    unit: '',
    icon: 'repeat-outline',
  },
  duration: {
    unit: '',
    icon: 'time-outline',
  },
  distance: {
    unit: 'm',
    icon: 'resize-outline',
  },
};

export default METRICS;

export function formatMetric(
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
