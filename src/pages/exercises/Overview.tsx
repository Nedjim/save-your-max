import { useRouter } from 'expo-router';
import { useDeferredValue, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import Wrapper from '../../components/Wrapper';
import AddMoreButton from '@/src/components/Buttons/AddMoreButton';
import Error from '@/src/components/Error';
import Loader from '@/src/components/Loader';
import { INITIAL_ANIMATED_ITEMS } from '@/src/constants/common/screen';
import Search from '@/src/containers/common/Search';
import SearchEmptyState from '@/src/containers/common/Search/EmptyState';
import ExercisesEmptyState from '@/src/containers/exercises/EmptyState';
import ExerciseList from '@/src/containers/exercises/List';
import MetricsFilters from '@/src/containers/exercises/MetricsFilters';
import ExercisesSortToolbar from '@/src/containers/exercises/Sort';
import { useExercises } from '@/src/hooks/exercises';
import { Metric } from '@/src/types/exercises';
import { ExercisesSortType } from '@/src/types/exercises/filters';

export default function ExercisesOverviewPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const debouncedSearch = useDeferredValue(search);
  const [sortBy, setSortBy] = useState<ExercisesSortType>('name-asc');
  const [metrics, setMetrics] = useState<Metric[]>([]);

  const {
    data: exercisesData,
    isPending,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useExercises(debouncedSearch, sortBy, metrics);

  if (isPending && !exercisesData) {
    return <Loader />;
  }

  if (isError) {
    return <Error message={t('exercises.load_error')} />;
  }

  const firstPage = exercisesData?.pages[0];

  if (!firstPage) {
    return <Error message={t('exercises.load_error')} />;
  }

  const { total, totalCount } = firstPage;

  if (totalCount === 0) {
    return <ExercisesEmptyState />;
  }

  const exercises = exercisesData?.pages.flatMap((page) => page.data);

  const handleSearchChange = (value: string) => {
    setSearch(value);
  };

  const handleMetricsChange = (value: Metric[]) => {
    setMetrics(value);
  };

  const handleSortChange = (value: ExercisesSortType) => {
    setSortBy(value);
  };

  const handleResetFilters = () => {
    setSearch('');
    setMetrics([]);
  };

  const handleLoadMore = () => {
    if (!isFetchingNextPage && hasNextPage) {
      fetchNextPage();
    }
  };

  const animatedIndexes = new Map(
    exercisesData?.pages[0]?.data
      .slice(0, INITIAL_ANIMATED_ITEMS)
      .map((exercise, index) => [exercise.id, index]) ?? [],
  );

  return (
    <Wrapper>
      <View style={styles.exercises}>
        <Search
          value={search}
          placeholder={t('exercises.search_placeholder')}
          onChange={handleSearchChange}
        />
        <MetricsFilters
          selectedMetrics={metrics}
          onChange={handleMetricsChange}
        />
        <ExercisesSortToolbar
          results={exercises.length}
          total={total}
          sortBy={sortBy}
          setSortBy={handleSortChange}
        />
        {total === 0 ? (
          <SearchEmptyState onReset={handleResetFilters} />
        ) : (
          <ExerciseList
            exercises={exercises}
            hasNextPage={hasNextPage}
            isFetchingNextPage={isFetchingNextPage}
            onLoadMore={handleLoadMore}
            animatedIndexes={animatedIndexes}
          />
        )}
        <AddMoreButton
          label={t('exercises.add_new')}
          onPress={() => router.push('/exercises/create')}
        />
      </View>
    </Wrapper>
  );
}

const styles = StyleSheet.create({
  exercises: {
    flex: 1,
    gap: 16,
  },
});
