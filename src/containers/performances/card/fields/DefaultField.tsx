import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import { DEFAULT_TEXT_COLOR, GREY, TURQUOISE } from '@/src/constants/colors';

type DefaultFieldProps = {
  value: string;
  metric: string;
};

export default function DefaultField(props: DefaultFieldProps) {
  const { value, metric } = props;
  const { t } = useTranslation();

  return (
    <View style={styles.field}>
      <Text style={styles.text}>
        <Text style={styles.firstLetter}>{t(`performances.${metric}`)[0]}</Text>
        <Text style={styles.defaultTextColor}>
          {t(`performances.${metric}`).slice(1)}:
        </Text>
      </Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    display: 'flex',
    flexDirection: 'row',
    gap: 8,
  },
  value: {
    color: TURQUOISE,
  },
  defaultTextColor: {
    color: DEFAULT_TEXT_COLOR,
  },
  firstLetter: {
    color: TURQUOISE,
  },
  text: {
    color: GREY,
  },
});
