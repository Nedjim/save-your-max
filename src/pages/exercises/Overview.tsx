import { useRouter } from 'expo-router';
import { useDeferredValue, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import Wrapper from '../../components/Wrapper';
import AddMoreButton from '@/src/components/Buttons/AddMoreButton';
import Error from '@/src/components/Error';
import Loader from '@/src/components/Loader';
import Search from '@/src/containers/common/Search';
import SearchEmptyState from '@/src/containers/common/Search/EmptyState';
import ExercisesEmptyState from '@/src/containers/exercises/EmptyState';
import ExerciseList from '@/src/containers/exercises/List';
import MetricsFilters from '@/src/containers/exercises/MetricsFilters';
import ExercisesSortToolbar from '@/src/containers/exercises/Sort';
import { useExercises } from '@/src/hooks/exercises';
import { PRCalculation } from '@/src/types/exercises';
import { ExercisesSortType } from '@/src/types/exercises/filters';

export default function ExercisesOverviewPage() {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDeferredValue(search);

  const [sortBy, setSortBy] = useState<ExercisesSortType>('name-asc');
  const [metrics, setMetrics] = useState<PRCalculation[]>([]);

  const {
    data: exercisesData,
    isPending,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useExercises(debouncedSearch, sortBy, metrics);

  const { t } = useTranslation();
  const router = useRouter();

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

  const exercises = exercisesData.pages.flatMap((page) => page.data);

  const handleResetFilters = () => {
    setSearch('');
    setMetrics([]);
  };

  const handleLoadMore = () => {
    if (!isFetchingNextPage && hasNextPage) {
      fetchNextPage();
    }
  };

  return (
    <Wrapper>
      <View style={styles.exercises}>
        <Search
          value={search}
          placeholder={t('exercises.search_placeholder')}
          onChange={setSearch}
        />
        <MetricsFilters selectedMetrics={metrics} onChange={setMetrics} />
        <ExercisesSortToolbar
          results={exercises.length}
          total={total}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />
        {total === 0 ? (
          <SearchEmptyState onReset={handleResetFilters} />
        ) : (
          <ExerciseList
            exercises={exercises}
            hasNextPage={hasNextPage}
            isFetchingNextPage={isFetchingNextPage}
            onLoadMore={handleLoadMore}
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
