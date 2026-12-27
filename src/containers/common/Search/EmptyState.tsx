import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  ACCENT,
  TEXT_MUTED,
  TEXT_PRIMARY,
} from '@/src/constants/common/colors';

type SearchEmptyStateProps = {
  onReset: () => void;
};

export default function SearchEmptyState(props: SearchEmptyStateProps) {
  const { onReset } = props;

  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name="search-outline" size={40} color={ACCENT} />
      </View>

      <Text style={styles.title}>{t('filters.no_results_title')}</Text>

      <Text style={styles.description}>
        {t('filters.no_results_description')}
      </Text>

      <Pressable
        style={({ pressed }) => [
          styles.resetButton,
          pressed && styles.resetButtonPressed,
        ]}
        onPress={onReset}
        accessibilityRole="button"
      >
        <Ionicons name="refresh-outline" size={18} color={ACCENT} />

        <Text style={styles.resetButtonText}>{t('filters.reset_filters')}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 40,
    gap: 16,
  },

  iconContainer: {
    width: 88,
    height: 88,
    borderRadius: 24,
    backgroundColor: '#172D35',
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    color: TEXT_PRIMARY,
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
  },

  description: {
    color: TEXT_MUTED,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },

  resetButton: {
    minHeight: 48,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: ACCENT,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 4,
  },

  resetButtonPressed: {
    opacity: 0.7,
  },

  resetButtonText: {
    color: ACCENT,
    fontSize: 14,
    fontWeight: '600',
  },
});
