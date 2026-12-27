import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import getExerciseAppearance from '../../../constants/exercises/metric-theme';
import {
  ACCENT,
  CARD,
  CONNECTOR,
  SURFACE_RAISED,
  SURFACE_VARIANT,
  TEXT_MUTED,
  TEXT_PRIMARY,
} from '@/src/constants/common/colors';
import { PRCalculation } from '@/src/types/exercises';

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
                  <Ionicons name={icon} size={13} color={TEXT_MUTED} />

                  <Text style={styles.metricLabel}>{t(label)}</Text>
                </View>
              );
            })}
          </View>
        )}
      </View>

      <Ionicons name="chevron-forward" size={20} color={CONNECTOR} />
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
    backgroundColor: CARD,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: SURFACE_RAISED,
  },

  cardPressed: {
    backgroundColor: SURFACE_VARIANT,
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
    color: TEXT_PRIMARY,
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
    color: TEXT_MUTED,
    fontSize: 11,
    fontWeight: '400',
  },
});
