import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text } from 'react-native';
import {
  ACCENT,
  SURFACE_ALT,
  TEXT_MUTED,
  TEXT_PRIMARY,
} from '@/src/constants/common/colors';
import { SortType } from '@/src/types/common/filters';

type SortButtonProps<T extends SortType> = {
  visible: boolean;
  sortBy: T;
  options: T[];
  onPress: () => void;
};

export default function SortButton<T extends SortType>({
  visible,
  sortBy,
  options,
  onPress,
}: SortButtonProps<T>) {
  const { t } = useTranslation();

  const selectedOption = options.find((option) => option === sortBy);
  const translationKey = selectedOption?.replace('-', '_');
  const title = t(`filters.sort_${translationKey}`);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={t('exercises.sort.label')}
      accessibilityState={{ expanded: visible }}
      hitSlop={4}
      style={({ pressed }) => [
        styles.sortButton,
        pressed && styles.sortButtonPressed,
      ]}
    >
      <Ionicons name="swap-vertical" size={17} color={ACCENT} />

      <Text style={styles.sortLabel} numberOfLines={1}>
        {selectedOption && title}
      </Text>

      <Ionicons
        name={visible ? 'chevron-up' : 'chevron-down'}
        size={14}
        color={TEXT_MUTED}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  sortButtonPressed: {
    backgroundColor: SURFACE_ALT,
  },
  sortLabel: {
    color: TEXT_PRIMARY,
    fontSize: 13,
    fontWeight: '500',
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    height: 36,
    borderRadius: 8,
  },
});
