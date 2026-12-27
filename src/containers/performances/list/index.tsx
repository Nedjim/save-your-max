import { useLocalSearchParams, useRouter } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';
import PerformanceCard from '../../performance/Card';
import HistoryIndicator from '@/src/components/HistoryIndicator';
import { Performance } from '@/src/types/performances';
import { GetPerformancesResponse } from '@/src/types/performances/api';

type PerformanceListProps = {
  performances: Performance[];
  exercise: GetPerformancesResponse['exercise'];
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  onLoadMore: () => void;
};

export default function PerformanceList(props: PerformanceListProps) {
  const {
    performances,
    exercise,
    hasNextPage,
    isFetchingNextPage,
    onLoadMore,
  } = props;

  const { id: exerciseId } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { prCalculations } = exercise;

  return (
    <View style={styles.performanceContent}>
      <FlatList
        data={performances}
        style={styles.performanceList}
        contentContainerStyle={styles.performanceListContent}
        renderItem={({ item }) => {
          const handlePress = () =>
            router.push({
              pathname: '/exercises/[id]/performances/[performanceId]',
              params: {
                id: exerciseId,
                performanceId: item.id,
              },
            });

          return (
            <PerformanceCard
              performance={item}
              metrics={prCalculations}
              onPress={handlePress}
            />
          );
        }}
        keyExtractor={(performance) => performance.id}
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
  performanceContent: {
    flex: 1,
  },
  performanceList: {
    flex: 1,
  },
  performanceListContent: {
    gap: 8,
    paddingBottom: 16,
  },
});
