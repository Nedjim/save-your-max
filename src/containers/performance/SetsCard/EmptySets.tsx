import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import DefaultText from '@/src/components/DefaultText';
import { BORDER, CARD, MUTED } from '@/src/constants/common/colors';

export default function EmptySets() {
  const { t } = useTranslation();

  return (
    <View style={styles.emptySets}>
      <Ionicons name="barbell-outline" size={32} color={MUTED} />
      <DefaultText style={styles.text}>
        {t('performances.detail_empty_sets')}
      </DefaultText>
    </View>
  );
}

const styles = StyleSheet.create({
  emptySets: {
    minHeight: 150,
    gap: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: CARD,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: BORDER,
  },
  text: {
    color: MUTED,
    fontSize: 14,
  },
});
