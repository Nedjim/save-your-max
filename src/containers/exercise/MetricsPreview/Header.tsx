import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import {
  ACCENT,
  BORDER_DEEP_TEAL,
  DARK_TEAL,
  WHITE,
} from '@/src/constants/common/colors';
import { FADE_IN } from '@/src/constants/exercises/metrics';

type MetricPreviewHeaderProps = {
  count: number;
};

export default function MetricPreviewHeader(props: MetricPreviewHeaderProps) {
  const { t } = useTranslation();
  const { count } = props;

  return (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <Ionicons name="eye-outline" size={24} color={ACCENT} />
        <Animated.Text style={styles.title} accessibilityRole="header">
          {t('exercises.metric_preview_title')}
        </Animated.Text>
      </View>

      <View style={styles.badge}>
        <Animated.Text key={count} entering={FADE_IN} style={styles.badgeText}>
          {t('exercises.metric_preview_count', { count })}
        </Animated.Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  headerLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  title: {
    flexShrink: 1,
    color: WHITE,
    fontSize: 17,
    fontWeight: '700',
  },
  badge: {
    flexShrink: 0,
    backgroundColor: DARK_TEAL,
    borderWidth: 1,
    borderColor: BORDER_DEEP_TEAL,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  badgeText: {
    color: WHITE,
    fontSize: 12,
    fontWeight: '600',
  },
});
