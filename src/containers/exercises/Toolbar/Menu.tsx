import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import { Menu } from 'react-native-paper';
import SORT_OPTIONS, { ExerciseSort } from './options';
import SortButton from './SortButton';

const ACTIVE_COLOR = '#20C5B5';
const TEXT_COLOR = '#F1F5F5';

type ToolbarMenuProps = {
  visible: boolean;
  sort: ExerciseSort;
  onSortChange: (value: ExerciseSort) => void;
  onPress: () => void;
  onClose: () => void;
};

export default function ToolbarMenu(props: ToolbarMenuProps) {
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
                ? () => (
                    <Ionicons name="checkmark" size={18} color={ACTIVE_COLOR} />
                  )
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
    backgroundColor: '#1B2B35',
    borderRadius: 12,
    minWidth: 180,
    paddingVertical: 4,
  },
  menuItem: {
    height: 40,
  },
  menuItemTitle: {
    color: TEXT_COLOR,
    fontSize: 13,
  },
  selectedTitle: {
    color: ACTIVE_COLOR,
    fontWeight: '600',
  },
});
