import { AntDesign } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import { TURQUOISE, WHITE } from '@/src/constants/colors';

type RepsFieldProps = {
  value: number;
};

const SetsField = (props: RepsFieldProps) => {
  const { value } = props;
  const { t } = useTranslation();

  return (
    <View style={styles.sets}>
      <AntDesign name="reload" size={16} color={TURQUOISE} />
      <Text style={styles.text}>
        {t('performances.card_sets_field', { count: value })}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  sets: {
    display: 'flex',
    flexDirection: 'row',
    gap: 8,
  },
  text: {
    color: WHITE,
  },
});

export default SetsField;
