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
import PerformancesEmptyState from '@/src/containers/performances/EmptyState';
import PerformanceList from '@/src/containers/performances/List';
import PerformancesSortToolbar from '@/src/containers/performances/Sort';
import PerformanceSummary from '@/src/containers/performances/Summary';
import { usePerformances } from '@/src/hooks/performances';
import { PerformancesSortType } from '@/src/types/performances/filters';

export default function PerformancesOverviewPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useTranslation();
  const router = useRouter();

  const [sortBy, setSortBy] = useState<PerformancesSortType>('date-desc');

  const {
    data: performancesData,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePerformances(id, sortBy);

  if (isLoading) return <Loader />;

  if (isError) {
    return <Error message={t('performances.load_error')} />;
  }

  const firstPage = performancesData?.pages[0];

  if (!firstPage) {
    return <Error message={t('performances.load_error')} />;
  }

  const { exercise, total } = firstPage;

  const performances = performancesData.pages.flatMap((page) => page.data);

  if (total === 0) {
    return <PerformancesEmptyState />;
  }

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
          onLoadMore={() => {
            if (!isFetchingNextPage && hasNextPage) {
              fetchNextPage();
            }
          }}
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
