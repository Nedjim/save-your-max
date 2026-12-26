import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import Wrapper from '../../components/Wrapper';
import AddMoreButton from '@/src/components/Buttons/AddMoreButton';
import Error from '@/src/components/Error';
import Loader from '@/src/components/Loader';
import Search from '@/src/components/Search';
import ExercisesEmptyState from '@/src/containers/exercises/EmptyState';
import ExerciseList from '@/src/containers/exercises/List';
import MetricsFilters from '@/src/containers/exercises/MetricsFilters';
import SortToolbar from '@/src/containers/SortToolbar';
import { useExercises } from '@/src/hooks/exercises';

export default function ExercisesOverviewPage() {
  const {
    data: exercisesData,
    isPending,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useExercises();
  const { t } = useTranslation();
  const router = useRouter();

  if (isPending) {
    return <Loader />;
  }

  if (isError) {
    return <Error message={t('exercises.load_error')} />;
  }

  const firstPage = exercisesData?.pages[0];

  if (!firstPage) {
    return <Error message={t('exercises.load_error')} />;
  }

  const { total } = firstPage;

  const exercises = exercisesData.pages.flatMap((page) => page.data);

  if (total === 0) {
    return <ExercisesEmptyState />;
  }

  return (
    <Wrapper>
      <View style={styles.exercises}>
        <Search
          value=""
          placeholder={t('exercises.search_placeholder')}
          onChange={() => {}}
        />
        <MetricsFilters value={[]} onChange={() => {}} />
        <SortToolbar results={exercises.length} total={total} />
        <ExerciseList
          exercises={exercises}
          hasNextPage={hasNextPage}
          isFetchingNextPage={isFetchingNextPage}
          onLoadMore={() => {
            if (!isFetchingNextPage && hasNextPage) {
              fetchNextPage();
            }
          }}
        />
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
