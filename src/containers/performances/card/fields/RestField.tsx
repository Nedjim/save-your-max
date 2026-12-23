import { AntDesign } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import { TURQUOISE, WHITE } from '@/src/constants/colors';

type RestFieldProps = {
  value: number;
};

export default function RestField(props: RestFieldProps) {
  const { value } = props;
  const { t } = useTranslation();

  return (
    <View style={styles.rest}>
      <AntDesign name="clock-circle" size={16} color={TURQUOISE} />
      <Text style={styles.text}>
        {t('performances.card_rest_field', { count: value })}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  rest: {
    display: 'flex',
    flexDirection: 'row',
    gap: 8,
  },
  text: {
    color: WHITE,
  },
});
