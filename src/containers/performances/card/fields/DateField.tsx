import { Ionicons } from '@expo/vector-icons';
import dayjs from 'dayjs';
import { StyleSheet, Text, View } from 'react-native';
import { GREY, WHITE } from '@/src/constants/colors';
import { DATE_FORMAT } from '@/src/utils/date';

type DateFieldProps = {
  date: string;
};

const DateField = (props: DateFieldProps) => {
  const { date } = props;

  const formattedDate = dayjs(date).format(DATE_FORMAT);

  return (
    <View style={styles.date}>
      <Ionicons name="calendar-outline" size={16} color={WHITE} />
      <Text style={styles.text}>{formattedDate}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  date: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  text: {
    color: GREY,
    fontSize: 16,
  },
});

export default DateField;
