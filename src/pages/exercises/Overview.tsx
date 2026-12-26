import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import Wrapper from '../../components/Wrapper';
import AddMoreButton from '@/src/components/Buttons/AddMoreButton';
import Error from '@/src/components/Error';
import Loader from '@/src/components/Loader';
import Search from '@/src/components/Search';
import ExercisesEmptyState from '@/src/containers/exercises/EmptyState';
import ExercisesFilters from '@/src/containers/exercises/Filters';
import ExerciseList from '@/src/containers/exercises/List';
import ExercisesToolbar from '@/src/containers/exercises/Toolbar';
import { SortType } from '@/src/containers/SortMenu/options';
import { useExercises } from '@/src/hooks/exercises';

export default function ExercisesOverviewPage() {
  const { data: exercises = [], isPending, isError } = useExercises();
  const { t } = useTranslation();
  const router = useRouter();

  const [sort, setSort] = useState<SortType>('name-asc');

  if (isPending) {
    return <Loader />;
  }

  if (isError) {
    return <Error message={t('exercises.load_error')} />;
  }

  if (!exercises.length) {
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
        <ExercisesFilters value={[]} onChange={() => {}} />
        <ExercisesToolbar
          count={exercises.length}
          sort={sort}
          onSortChange={setSort}
        />
        <ExerciseList exercises={exercises} />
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
    gap: 24,
  },
});
