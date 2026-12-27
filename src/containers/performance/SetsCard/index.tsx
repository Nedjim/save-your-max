import { StyleSheet, View } from 'react-native';
import { Performance } from '@/src/types/performances';
import { PerformanceFieldsValue } from '@/src/types/performances/forms';
import EmptySets from './EmptySets';
import SetsCardHeader from './Header';
import SetsTable from './SetsTable';

type DetailSetsCardProps = {
  sets: Performance['sets'];
  metrics: PerformanceFieldsValue[];
};

const DetailSetsCard = (props: DetailSetsCardProps) => {
  const { sets, metrics } = props;

  return (
    <View style={styles.setsCard}>
      <SetsCardHeader />
      {sets.length === 0 && <EmptySets />}
      {sets.length > 0 && <SetsTable sets={sets} metrics={metrics} />}
    </View>
  );
};

const styles = StyleSheet.create({
  setsCard: {
    flex: 1,
    gap: 16,
  },
});

export default DetailSetsCard;
