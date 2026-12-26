import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text } from 'react-native';
import SORT_OPTIONS, { SortType } from './options';
import { ACCENT } from '@/src/constants/colors';

const GREY_COLOR = '#82969D';
const TEXT_COLOR = '#F1F5F5';

type SortButtonProps = {
  visible: boolean;
  sort: SortType;
  onPress: () => void;
};

export default function SortButton(props: SortButtonProps) {
  const { visible, sort, onPress } = props;

  const { t } = useTranslation();
  const selectedOption = SORT_OPTIONS.find((option) => option.value === sort);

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
        {selectedOption && t(selectedOption.label)}
      </Text>

      <Ionicons
        name={visible ? 'chevron-up' : 'chevron-down'}
        size={14}
        color={GREY_COLOR}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  sortButtonPressed: {
    backgroundColor: '#1B2B35',
  },
  sortLabel: {
    color: TEXT_COLOR,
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
