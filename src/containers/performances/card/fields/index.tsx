import { StyleSheet, Text, View } from 'react-native';
import { GREY } from '@/src/constants/colors';
import { Performance } from '@/src/types';
import DateField from './DateField';
import RestField from './RestField';
import SetsField from './SetsField';

type FieldsProps = {
  performance: Performance;
};

export default function Fields(props: FieldsProps) {
  const { performance } = props;
  const { date, sets, restBetweenSets } = performance;

  return (
    <View style={styles.fields}>
      <DateField date={date} />
      <View style={styles.setsDetails}>
        <SetsField value={sets.length} />
        {restBetweenSets && (
          <>
            <Text style={styles.separator}>-</Text>
            <RestField value={restBetweenSets} />
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fields: {
    display: 'flex',
    gap: 12,
  },
  setsDetails: {
    display: 'flex',
    flexDirection: 'row',
    gap: 8,
  },
  separator: {
    color: GREY,
    marginHorizontal: 8,
  },
});
