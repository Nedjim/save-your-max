import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { TEXT_MUTED } from '@/src/constants/common/colors';

export default function MetricPreviewNote() {
  const { t } = useTranslation();

  return (
    <View style={styles.exampleNote}>
      <Ionicons
        name="information-circle-outline"
        size={15}
        color={TEXT_MUTED}
      />

      <Animated.Text style={styles.exampleText}>
        {t('exercises.metric_preview_example_note')}
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  exampleNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
  },

  exampleText: {
    flex: 1,
    color: TEXT_MUTED,
    fontSize: 12,
  },
});
