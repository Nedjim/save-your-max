import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import {
  ACCENT,
  BORDER_BLUE_TEAL,
  DARK_BLUE_TEAL,
  LIGHT_SLATE,
  WHITE,
} from '@/src/constants/common/colors';
import {
  CARD_EXITING,
  METRICS_PREVIEW_LAYOUT,
} from '@/src/constants/common/screen';
import { FADE_IN } from '@/src/constants/exercises/metrics';

type MetricPreviewEmptyProps = {
  description: string;
};

export default function MetricPreviewEmpty(props: MetricPreviewEmptyProps) {
  const { t } = useTranslation();
  const { description } = props;

  return (
    <Animated.View
      key="empty"
      entering={FADE_IN}
      exiting={CARD_EXITING}
      layout={METRICS_PREVIEW_LAYOUT}
      style={styles.emptyItem}
    >
      <View style={styles.empty}>
        <Ionicons name="stats-chart-outline" size={26} color={ACCENT} />

        <View style={styles.emptyContent}>
          <Animated.Text style={styles.emptyTitle}>
            {t('exercises.metric_preview_empty_title')}
          </Animated.Text>

          <Animated.Text style={styles.emptyDescription}>
            {description}
          </Animated.Text>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  empty: {
    minHeight: 100,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: DARK_BLUE_TEAL,
    borderWidth: 1,
    borderColor: BORDER_BLUE_TEAL,
    borderRadius: 16,
    padding: 16,
  },
  emptyContent: {
    flex: 1,
    gap: 4,
  },
  emptyTitle: {
    color: WHITE,
    fontSize: 14,
    fontWeight: '600',
  },
  emptyDescription: {
    color: LIGHT_SLATE,
    fontSize: 12,
    lineHeight: 17,
  },
  emptyItem: {
    width: '100%',
    paddingHorizontal: 5,
  },
});
