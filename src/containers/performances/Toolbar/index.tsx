import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import SortMenu from '../../SortMenu';
import { SortType } from '../../SortMenu/options';
import { DEFAULT_TEXT_COLOR } from '@/src/constants/colors';

type PerformancesToolbarProps = {
  results: number;
  total: number;
};

export default function PerformancesToolbar(props: PerformancesToolbarProps) {
  const { t } = useTranslation();
  const { results, total } = props;
  const [sort] = useState<SortType>('name-asc'); // setSort

  const [visible, setVisible] = useState(false);

  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  return (
    <View style={styles.toolbar}>
      <Text style={styles.count}>
        {t('performances.history_banner_result', {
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
