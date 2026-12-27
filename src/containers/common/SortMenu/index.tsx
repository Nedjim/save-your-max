import { StyleSheet } from 'react-native';
import { Menu } from 'react-native-paper';
import { SURFACE_ALT } from '@/src/constants/common/colors';
import type { SortType } from '@/src/types/common/filters';
import SortButton from './Button';
import MenuItem from './Item';

type SortMenuProps<T extends SortType> = {
  visible: boolean;
  sortBy: T;
  options: T[];
  onSortChange: (value: T) => void;
  onPress: () => void;
  onClose: () => void;
};

export default function SortMenu<T extends SortType>(props: SortMenuProps<T>) {
  const { visible, sortBy, options, onSortChange, onPress, onClose } = props;

  return (
    <Menu
      visible={visible}
      onDismiss={onClose}
      anchorPosition="top"
      statusBarHeight={0}
      style={styles.menuPosition}
      contentStyle={styles.menu}
      anchor={
        <SortButton
          visible={visible}
          sortBy={sortBy}
          options={options}
          onPress={onPress}
        />
      }
    >
      {options.map((value) => {
        return (
          <MenuItem
            key={value}
            value={value}
            onPress={() => {
              onSortChange(value);
              onClose();
            }}
            selected={sortBy === value}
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
});
