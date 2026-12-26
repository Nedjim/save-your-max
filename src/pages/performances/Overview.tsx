import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import Wrapper from '../../components/Wrapper';
import AddMoreButton from '@/src/components/Buttons/AddMoreButton';
import DefaultText from '@/src/components/DefaultText';
import Error from '@/src/components/Error';
import Loader from '@/src/components/Loader';
import Search from '@/src/components/Search';
import { TURQUOISE } from '@/src/constants/colors';
import PerformanceList from '@/src/containers/performances/List';
import PerformancesEmptyState from '@/src/containers/performances/EmptyState';
import PerformanceSummary from '@/src/containers/performances/Summary';
import PerformancesToolbar from '@/src/containers/performances/Toolbar';
import { usePerformances } from '@/src/hooks/performances';

export default function PerformancesOverviewPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useTranslation();
  const router = useRouter();

  const {
    data: performancesData,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePerformances(id);

  if (isLoading) return <Loader />;

  if (isError) {
    return <Error message={error.message} />;
  }

  const firstPage = performancesData?.pages[0];

  if (!firstPage) {
    return <Error message="Impossible de charger les performances." />;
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
        <Search
          value=""
          placeholder={t('performances.search_placeholder')}
          onChange={() => {}}
        />
        <PerformancesToolbar results={performances.length} total={total} />
        {exercise && (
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
        )}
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
    gap: 24,
  },
  history: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
});
