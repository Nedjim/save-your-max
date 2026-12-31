import dayjs from 'dayjs';
import { StyleSheet, Text, View } from 'react-native';
import { ACCENT, ICE_WHITE } from '@/src/constants/common/colors';
import { DAY_FORMAT, MONTH_FORMAT } from '@/src/constants/common/date';

type CardMainDateProps = {
  date: string;
};

export default function CardMainDate(props: CardMainDateProps) {
  const { date } = props;
  const formattedDate = dayjs(date);

  return (
    <View style={styles.dateContainer}>
      <Text style={styles.day}>{formattedDate.format(DAY_FORMAT)}</Text>
      <Text style={styles.month}>
        {formattedDate.format(MONTH_FORMAT).replace('.', '')}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  dateContainer: {
    width: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },
  day: {
    fontSize: 22,
    lineHeight: 25,
    fontWeight: '700',
    color: ICE_WHITE,
    fontVariant: ['tabular-nums'],
  },
  month: {
    fontSize: 11,
    fontWeight: '600',
    color: ACCENT,
    textTransform: 'uppercase',
  },
});
