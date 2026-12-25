import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import ToolbarMenu from './Menu';
import { ExerciseSort } from './options';

type ExercisesToolbarProps = {
  count: number;
  sort: ExerciseSort;
  onSortChange: (sort: ExerciseSort) => void;
};

const GREY_COLOR = '#82969D';

export default function ExercisesToolbar(props: ExercisesToolbarProps) {
  const { count, sort, onSortChange } = props;

  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  const handleSortChange = (value: ExerciseSort) => {
    closeMenu();

    if (value !== sort) {
      onSortChange(value);
    }
  };

  return (
    <View style={styles.toolbar}>
      <Text style={styles.count}>{t('exercises.count', { count })}</Text>

      <ToolbarMenu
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
    color: GREY_COLOR,
    fontSize: 14,
    fontWeight: '600',
  },
});
