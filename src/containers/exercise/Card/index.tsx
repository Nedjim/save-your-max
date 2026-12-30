import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import {
  getExerciseAppearance,
  METRICS_CONFIG,
} from '../../../constants/exercises/theme';
import CardIcon from '@/src/components/Card/IconContainer';
import { TEXT_MUTED, TEXT_PRIMARY } from '@/src/constants/common/colors';
import { Metric } from '@/src/types/exercises';
import PressableCard from './Pressable';

type ExerciseCardProps = {
  title: string;
  metrics: Metric[];
  onPress?: () => void;
};

export default function ExerciseCard(props: ExerciseCardProps) {
  const { t } = useTranslation();

  const { title, metrics, onPress } = props;
  const { backgroundColor, color, icon } = getExerciseAppearance(metrics);

  return (
    <PressableCard
      onPress={onPress}
      chevronDirection="right"
      accessibilityLabel={title}
    >
      <CardIcon backgroundColor={backgroundColor} color={color} icon={icon} />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>

        {metrics.length > 0 && (
          <View style={styles.metrics}>
            {metrics.map((metric) => {
              const { icon, translateKey } = METRICS_CONFIG[metric];

              return (
                <View key={metric} style={styles.metric}>
                  <Ionicons name={icon} size={13} color={TEXT_MUTED} />
                  <Text style={styles.metricLabel}>{t(translateKey)}</Text>
                </View>
              );
            })}
          </View>
        )}
      </View>
    </PressableCard>
  );
}

const styles = StyleSheet.create({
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
