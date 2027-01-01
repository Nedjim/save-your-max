import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import Wrapper from '../../components/Wrapper';
import AddMoreButton from '@/src/components/Buttons/AddMoreButton';
import DefaultText from '@/src/components/DefaultText';
import Error from '@/src/components/Error';
import Loader from '@/src/components/Loader';
import { TURQUOISE } from '@/src/constants/common/colors';
import { INITIAL_ANIMATED_ITEMS } from '@/src/constants/common/screen';
import PerformancesEmptyState from '@/src/containers/performances/EmptyState';
import PerformanceList from '@/src/containers/performances/List';
import PerformancesSortToolbar from '@/src/containers/performances/Sort';
import PerformanceSummary from '@/src/containers/performances/Summary';
import { usePerformances } from '@/src/hooks/performances';
import { PerformancesSortType } from '@/src/types/performances/filters';

export default function PerformancesOverviewPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [sortBy, setSortBy] = useState<PerformancesSortType>('date-desc');

  const {
    data: performancesData,
    isPending,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePerformances(id, sortBy);

  if (isPending) return <Loader />;

  if (isError) {
    return <Error message={t('performances.load_error')} />;
  }

  const firstPage = performancesData?.pages[0];

  if (!firstPage) {
    return <Error message={t('performances.load_error')} />;
  }

  const { total, exercise } = firstPage;

  if (total === 0) {
    return (
      <PerformancesEmptyState
        exerciseId={exercise.id}
        exerciseTitle={exercise.title}
      />
    );
  }

  const performances = performancesData.pages.flatMap((page) => page.data);

  const handleLoadMore = () => {
    if (!isFetchingNextPage && hasNextPage) {
      fetchNextPage();
    }
  };

  const animatedIndexes = new Map(
    performancesData?.pages[0]?.data
      .slice(0, INITIAL_ANIMATED_ITEMS)
      .map((performance, index) => [performance.id, index]) ?? [],
  );

  return (
    <Wrapper>
      <View style={styles.overview}>
        <PerformanceSummary
          total={total}
          performances={performances}
          exercise={exercise}
        />
        <View style={styles.history}>
          <Ionicons name="bar-chart-outline" size={24} color={TURQUOISE} />
          <DefaultText>{t('performances.history_banner_title')}</DefaultText>
        </View>
        <PerformancesSortToolbar
          results={performances.length}
          total={total}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />
        <PerformanceList
          performances={performances}
          exercise={exercise}
          hasNextPage={!!hasNextPage}
          isFetchingNextPage={isFetchingNextPage}
          onLoadMore={handleLoadMore}
          animatedIndexes={animatedIndexes}
        />
        <AddMoreButton
          label={t('performances.add_more_button')}
          onPress={() => {
            router.push({
              pathname: '/exercises/[id]/performances/create',
              params: { id },
            });
          }}
        />
      </View>
    </Wrapper>
  );
}

const styles = StyleSheet.create({
  overview: {
    flex: 1,
    gap: 16,
  },
  history: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
});
