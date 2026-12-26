import { Ionicons } from '@expo/vector-icons';
import dayjs from 'dayjs';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ACCENT, DEFAULT_CONTAINER_BACKGROUND } from '@/src/constants/colors';
import { Performance, PRCalculation } from '@/src/types';

type IconName = keyof typeof Ionicons.glyphMap;

type PerformanceCardProps = {
  performance: Performance;
  metrics: PRCalculation[];
  onPress: () => void;
};

const COLORS = {
  card: '#14262F',
  border: '#203943',
  text: '#F1F7FA',
  secondary: '#91A5AE',
  primary: ACCENT,
  chevron: '#526174',
};

const METRIC_CONFIG: Record<
  PRCalculation,
  {
    icon: IconName;
    color: string;
    unit: string;
  }
> = {
  CHARGE: {
    icon: 'barbell-outline',
    color: ACCENT,
    unit: 'kg',
  },
  DURATION: {
    icon: 'timer-outline',
    color: '#F5B968',
    unit: '',
  },
  DISTANCE: {
    icon: 'navigate-outline',
    color: '#48B8F4',
    unit: 'm',
  },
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

const getMetricValue = (performance: Performance, metric: PRCalculation) => {
  const values = performance.sets
    .map((set) => {
      switch (metric) {
        case 'CHARGE':
          return set.weight;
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

  return `${formatNumber(max)} ${METRIC_CONFIG[metric].unit}`;
};

export default function PerformanceCard({
  performance,
  metrics,
  onPress,
}: PerformanceCardProps) {
  const { date, sets, restBetweenSets } = performance;
  const performanceDate = dayjs(date);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      {/* Date compacte */}
      <View style={styles.dateContainer}>
        <Text style={styles.day}>{performanceDate.format('DD')}</Text>

        <Text style={styles.month}>
          {performanceDate.format('MMM').replace('.', '')}
        </Text>
      </View>

      <View style={styles.dateSeparator} />

      {/* Informations */}
      <View style={styles.content}>
        <View style={styles.metadata}>
          <Text style={styles.year}>{performanceDate.format('YYYY')}</Text>

          <Text style={styles.dot}>·</Text>

          <Text style={styles.metadataText}>
            {sets.length} {sets.length > 1 ? 'séries' : 'série'}
          </Text>

          {restBetweenSets != null && (
            <>
              <Text style={styles.dot}>·</Text>

              <Text style={styles.metadataText}>
                Repos {formatDuration(restBetweenSets)}
              </Text>
            </>
          )}
        </View>

        <View style={styles.metrics}>
          {metrics.map((metric) => {
            const config = METRIC_CONFIG[metric];

            return (
              <View key={metric} style={styles.metric}>
                <Ionicons name={config.icon} size={14} color={config.color} />

                <Text style={styles.metricValue}>
                  {getMetricValue(performance, metric)}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      <Ionicons name="chevron-forward" size={17} color={COLORS.chevron} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: DEFAULT_CONTAINER_BACKGROUND,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 12,
  },

  pressed: {
    opacity: 0.7,
  },

  dateContainer: {
    width: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },

  day: {
    fontSize: 22,
    lineHeight: 25,
    fontWeight: '700',
    color: COLORS.text,
    fontVariant: ['tabular-nums'],
  },

  month: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.primary,
    textTransform: 'uppercase',
  },

  dateSeparator: {
    width: 1,
    height: 38,
    backgroundColor: COLORS.border,
  },

  content: {
    flex: 1,
    gap: 7,
  },

  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 5,
  },

  year: {
    fontSize: 11,
    color: COLORS.secondary,
  },

  metadataText: {
    fontSize: 11,
    color: COLORS.secondary,
  },

  dot: {
    fontSize: 11,
    color: COLORS.chevron,
  },

  metrics: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 12,
  },

  metric: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  metricValue: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
  },
});
