import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import { Menu } from 'react-native-paper';
import { ACCENT, SURFACE_ALT, TEXT_PRIMARY } from '@/src/constants/colors';
import SORT_OPTIONS, { SortType } from './options';
import SortButton from './SortButton';

type SortMenuProps = {
  visible: boolean;
  sort: SortType;
  onSortChange: (value: SortType) => void;
  onPress: () => void;
  onClose: () => void;
};

export default function SortMenu(props: SortMenuProps) {
  const { visible, sort, onSortChange, onPress, onClose } = props;
  const { t } = useTranslation();

  return (
    <Menu
      visible={visible}
      onDismiss={onClose}
      anchorPosition="top"
      statusBarHeight={0}
      style={styles.menuPosition}
      contentStyle={styles.menu}
      anchor={<SortButton sort={sort} visible={visible} onPress={onPress} />}
    >
      {SORT_OPTIONS.map((option) => {
        const selected = sort === option.value;

        return (
          <Menu.Item
            key={option.value}
            title={t(option.label)}
            onPress={() => onSortChange(option.value)}
            style={styles.menuItem}
            titleStyle={[
              styles.menuItemTitle,
              selected && styles.selectedTitle,
            ]}
            trailingIcon={
              selected
                ? () => <Ionicons name="checkmark" size={18} color={ACCENT} />
                : undefined
            }
          />
        );
      })}
    </Menu>
  );
}

const styles = StyleSheet.create({
  menuPosition: {
    marginTop: -16,
  },
  menu: {
    backgroundColor: SURFACE_ALT,
    borderRadius: 12,
    minWidth: 180,
    paddingVertical: 4,
  },
  menuItem: {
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
