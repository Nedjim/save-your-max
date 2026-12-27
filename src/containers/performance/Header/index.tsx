import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import DefaultText from '@/src/components/DefaultText';
import { ACCENT, MUTED } from '@/src/constants/common/colors';

type DetailHeaderProps = {
  exerciseTitle: string;
};

export default function DetailHeader(props: DetailHeaderProps) {
  const { exerciseTitle } = props;
  const { t } = useTranslation();

  return (
    <View style={styles.detailHeader}>
      <DefaultText style={styles.primaryTitle}>
        {t('performances.detail_title')}
      </DefaultText>

      <View style={styles.titleContainer}>
        <DefaultText style={styles.mainTitle}>{exerciseTitle}</DefaultText>
      </View>

      <DefaultText style={styles.subtitle}>
        {t('performances.detail_subtitle')}
      </DefaultText>
    </View>
  );
}

const styles = StyleSheet.create({
  detailHeader: {
    gap: 6,
  },

  primaryTitle: {
    color: ACCENT,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.8,
  },

  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },

  mainTitle: {
    flex: 1,
    fontSize: 30,
    fontWeight: '700',
    lineHeight: 36,
  },

  subtitle: {
    color: MUTED,
    fontSize: 14,
  },
});
