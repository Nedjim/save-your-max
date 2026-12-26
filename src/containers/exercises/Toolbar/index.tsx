import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import SortMenu from '../../SortMenu';
import { SortType } from '../../SortMenu/options';
import { TEXT_MUTED } from '@/src/constants/colors';

type ExercisesToolbarProps = {
  count: number;
  sort: SortType;
  onSortChange: (sort: SortType) => void;
};

export default function ExercisesToolbar(props: ExercisesToolbarProps) {
  const { count, sort, onSortChange } = props;

  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  const handleSortChange = (value: SortType) => {
    closeMenu();

    if (value !== sort) {
      onSortChange(value);
    }
  };

  return (
    <View style={styles.toolbar}>
      <Text style={styles.count}>{t('exercises.count', { count })}</Text>

      <SortMenu
        sort={sort}
        visible={visible}
        onSortChange={handleSortChange}
        onPress={openMenu}
        onClose={closeMenu}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  toolbar: {
    height: 36,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  count: {
    color: TEXT_MUTED,
    fontSize: 14,
    fontWeight: '600',
  },
});
