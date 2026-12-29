import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import HistoryIndicator from '@/src/components/HistoryIndicator';
import { LIST_ITEM_LAYOUT } from '@/src/constants/common/screen';
import { Performance } from '@/src/types/performances';
import { GetPerformancesResponse } from '@/src/types/performances/api';
import PerformancesListItem from './Item';

type PerformanceListProps = {
  performances: Performance[];
  exercise: GetPerformancesResponse['exercise'];
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  onLoadMore: () => void;
  animatedIndexes?: ReadonlyMap<string, number>;
};

export default function PerformanceList(props: PerformanceListProps) {
  const {
    performances,
    exercise,
    hasNextPage,
    isFetchingNextPage,
    onLoadMore,
    animatedIndexes,
  } = props;

  const { metrics } = exercise;

  return (
    <View style={styles.performanceContent}>
      <Animated.FlatList
        data={performances}
        keyExtractor={(performance) => performance.id}
        itemLayoutAnimation={LIST_ITEM_LAYOUT}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          return (
            <PerformancesListItem
              key={item.id}
              performance={item}
              metrics={metrics}
              animatedIndexes={animatedIndexes}
            />
          );
        }}
        ListFooterComponent={() => {
          if (!performances.length) {
            return null;
          }

          return (
            <HistoryIndicator
              variant={hasNextPage ? 'load-more' : 'end'}
              loading={hasNextPage && isFetchingNextPage}
              onPress={hasNextPage ? onLoadMore : undefined}
            />
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 8,
    paddingBottom: 16,
  },
  performanceContent: {
    flex: 1,
  },
  performanceList: {
    flex: 1,
  },
});
