import { StyleSheet, Text, View } from 'react-native';
import { WHITE } from '@/src/constants/colors';
import { Performance } from '@/src/types';
import DateField from './DateField';

type FieldsProps = {
  performance: Performance;
};

export default function Fields(props: FieldsProps) {
  const { performance } = props;
  const { date } = performance;

  return (
    <View style={styles.fields}>
      <DateField date={date} />
      <Text style={styles.text}>{performance.sets.length} sets</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fields: {
    display: 'flex',
    gap: 12,
  },
  text: {
    color: WHITE,
  },
});
