import { ScrollView, StyleSheet, View } from 'react-native';
import { BORDER, CARD } from '@/src/constants/common/colors';
import { Performance } from '@/src/types/performances';
import { PerformanceFieldsValue } from '@/src/types/performances/forms';
import SetsTableHeader from './SetsTableHeader';
import SetsTableRow from './SetsTableRow';

type SetsTableProps = {
  sets: Performance['sets'];
  metrics: PerformanceFieldsValue[];
};

const SetsTable = (props: SetsTableProps) => {
  const { sets, metrics } = props;

  return (
    <View style={styles.setsTable}>
      <SetsTableHeader metrics={metrics} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.setsContent}
        showsVerticalScrollIndicator={false}
      >
        {sets.map((set, index) => (
          <SetsTableRow
            key={set.id}
            set={set}
            index={index}
            metrics={metrics}
            isLast={index === sets.length - 1}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  setsTable: {
    flex: 1,
    minHeight: 0,
    paddingHorizontal: 16,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
  },
  scrollView: {
    flexShrink: 1,
  },
  setsContent: {
    flexGrow: 1,
  },
});

export default SetsTable;
