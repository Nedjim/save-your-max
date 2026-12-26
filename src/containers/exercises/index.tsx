import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import Search from '../../components/Search';
import { useExercises } from '../../hooks/exercises';
import { SortType } from '../SortMenu/options';
import AddMoreButton from '@/src/components/Buttons/AddMoreButton';
import Error from '@/src/components/Error';
import Loader from '@/src/components/Loader';
import EmptyState from './ExercisesEmptyState';
import ExercisesFilters from './Filters';
import ExerciseList from './List';
import ExercisesToolbar from './Toolbar';

function Exercises() {
  const { data: exercises = [], isLoading, isError, error } = useExercises();
  const { t } = useTranslation();
  const router = useRouter();

  const [sort, setSort] = useState<SortType>('name-asc');

  let content = null;

  if (isLoading) {
    content = <Loader />;
  }

  if (!isLoading && isError) {
    content = <Error message={error.message} />;
  }

  if (!isLoading && !isError && !exercises.length) {
    content = <EmptyState />;
  }

  return content ? (
    content
  ) : (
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
  );
}

const styles = StyleSheet.create({
  exercises: {
    flex: 1,
    gap: 24,
  },
});

export default Exercises;
