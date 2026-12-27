import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import { Menu } from 'react-native-paper';
import { ACCENT, TEXT_PRIMARY } from '@/src/constants/common/colors';
import { SortType } from '@/src/types/common/filters';

const TrailingIcon = <Ionicons name="checkmark" size={18} color={ACCENT} />;

type SortMenuProps<T extends SortType> = {
  value: T;
  selected: boolean;
  onPress: () => void;
};

export default function SortMenu<T extends SortType>({
  value,
  selected,
  onPress,
}: SortMenuProps<T>) {
  const { t } = useTranslation();

  const translationKey = value.replace('-', '_');

  return (
    <Menu.Item
      title={t(`filters.sort_${translationKey}`)}
      onPress={onPress}
      style={styles.menu}
      titleStyle={[styles.menuItemTitle, selected && styles.selectedTitle]}
      trailingIcon={selected ? () => TrailingIcon : undefined}
    />
  );
}

const styles = StyleSheet.create({
  menu: {
    height: 40,
  },
  menuItemTitle: {
    color: TEXT_PRIMARY,
    fontSize: 13,
  },
  selectedTitle: {
    color: ACCENT,
    fontWeight: '600',
  },
});
