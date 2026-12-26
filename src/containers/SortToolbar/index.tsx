import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import { SortType } from './SortMenu/options';
import { DEFAULT_TEXT_COLOR } from '@/src/constants/colors';
import SortMenu from './SortMenu';

type SortToolbarProps = {
  results: number;
  total: number;
};

export default function SortToolbar(props: SortToolbarProps) {
  const { t } = useTranslation();
  const { results, total } = props;
  const [sort] = useState<SortType>('name-asc'); // setSort

  const [visible, setVisible] = useState(false);

  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  return (
    <View style={styles.toolbar}>
      <Text style={styles.count}>
        {t('filters.result', {
          results: results,
          count: total,
        })}
      </Text>
      <SortMenu
        sort={sort}
        visible={visible}
        onSortChange={() => {}}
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
