import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import { DEFAULT_TEXT_COLOR } from '@/src/constants/common/colors';
import type { SortType } from '@/src/types/common/filters';
import SortMenu from '../SortMenu';

type SortToolbarProps<T extends SortType> = {
  results: number;
  total: number;
  value: T;
  options: T[];
  onChange: (value: T) => void;
};

export default function SortToolbar<T extends SortType>(
  props: SortToolbarProps<T>,
) {
  const { results, total, value, options, onChange } = props;
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  const resultsTitle = t('filters.result', {
    results,
    count: total,
  });

  return (
    <View style={styles.toolbar}>
      <Text style={styles.count}>{resultsTitle}</Text>

      <SortMenu
        sortBy={value}
        visible={visible}
        options={options}
        onSortChange={onChange}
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
    color: DEFAULT_TEXT_COLOR,
    fontSize: 14,
  },
});
