import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import DefaultText from '@/src/components/DefaultText';
import { MUTED } from '@/src/constants/common/colors';
import EditSetsButton from './EditSetsButton';

export default function SetsCardHeader() {
  const { t } = useTranslation();

  return (
    <View style={styles.setsCardHeader}>
      <View style={styles.titleContent}>
        <DefaultText style={styles.title}>
          {t('performances.detail_sets_detail_title')}
        </DefaultText>

        <DefaultText style={styles.subtitle}>
          {t('performances.detail_sets_detail_subtitle')}
        </DefaultText>
      </View>

      <EditSetsButton />
    </View>
  );
}

const styles = StyleSheet.create({
  setsCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  titleContent: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  subtitle: {
    color: MUTED,
    fontSize: 13,
  },
});
