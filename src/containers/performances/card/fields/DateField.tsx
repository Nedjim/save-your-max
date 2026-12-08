import dayjs from 'dayjs';
import { StyleSheet, Text } from 'react-native';
import { GREY } from '@/src/constants/colors';
import { DATE_FORMAT } from '@/src/utils/date';

type DateFieldProps = {
  date: string;
};

const DateField = (props: DateFieldProps) => {
  const { date } = props;

  const formattedDate = dayjs(date).format(DATE_FORMAT);

  return <Text style={styles.text}>{formattedDate}</Text>;
};

const styles = StyleSheet.create({
  text: {
    color: GREY,
  },
});

export default DateField;
