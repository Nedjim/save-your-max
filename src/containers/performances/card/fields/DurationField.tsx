import { formatDuration } from 'patine-ui';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import { DEFAULT_TEXT_COLOR, GREY, TURQUOISE } from '@/src/constants/colors';

type DurationFieldProps = {
  value: number;
};

export default function DurationField(props: DurationFieldProps) {
  const { value } = props;
  const { t } = useTranslation();

  const formattedValue = formatDuration(value);

  return (
    <View style={styles.field}>
      <Text style={styles.text}>
        <Text style={styles.firstLetter}>{t('performances.duration')[0]}</Text>
        <Text style={styles.defaultTextColor}>
          {t('performances.duration').slice(1)}:
        </Text>
      </Text>
      <Text style={styles.value}>{formattedValue}</Text>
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
