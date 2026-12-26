import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import getExerciseAppearance from '../../../constants/metric-theme';
import { ACCENT, DEFAULT_CONTAINER_BACKGROUND } from '@/src/constants/colors';
import { PRCalculation } from '@/src/types';

type ExerciseCardProps = {
  title: string;
  metrics: PRCalculation[];
  onPress: () => void;
};

type IconName = keyof typeof Ionicons.glyphMap;

type MetricConfig = {
  icon: IconName;
  label: string;
};

const METRICS: Record<PRCalculation, MetricConfig> = {
  CHARGE: {
    icon: 'barbell-outline',
    label: 'metrics.charge',
  },
  DURATION: {
    icon: 'timer-outline',
    label: 'metrics.duration',
  },
  DISTANCE: {
    icon: 'navigate-outline',
    label: 'metrics.distance',
  },
};

const TEXT_COLOR = '#F1F5F5';
const GREY_COLOR = '#82969D';

export default function ExerciseCard(props: ExerciseCardProps) {
  const { title, metrics, onPress } = props;

  const { t } = useTranslation();

  const appearance = getExerciseAppearance(metrics);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={title}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: appearance.backgroundColor },
        ]}
      >
        <Ionicons name={appearance.icon} size={23} color={appearance.color} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>

        {metrics.length > 0 && (
          <View style={styles.metrics}>
            {metrics.map((metric) => {
              const { icon, label } = METRICS[metric];

              return (
                <View key={metric} style={styles.metric}>
                  <Ionicons name={icon} size={13} color={GREY_COLOR} />

                  <Text style={styles.metricLabel}>{t(label)}</Text>
                </View>
              );
            })}
          </View>
        )}
      </View>

      <Ionicons name="chevron-forward" size={20} color="#526174" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: DEFAULT_CONTAINER_BACKGROUND,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1D303B',
  },

  cardPressed: {
    backgroundColor: '#1B3039',
    borderColor: ACCENT,
  },

  iconContainer: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },

  content: {
    flex: 1,
    gap: 7,
  },

  title: {
    color: TEXT_COLOR,
    fontSize: 15,
    fontWeight: '600',
  },

  metrics: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },

  metric: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  metricLabel: {
    color: GREY_COLOR,
    fontSize: 11,
    fontWeight: '400',
  },
});
