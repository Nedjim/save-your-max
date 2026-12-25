import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useExercises } from '../../hooks/exercises';
import AddExerciseButton from './Actions/AddButton';
import { ExerciseSort } from './Toolbar/options';
import Error from '@/src/components/Error';
import Loader from '@/src/components/Loader';
import EmptyState from './ExercisesEmptyState';
import ExercisesFilters from './Filters';
import ExerciseList from './List';
import ExercisesSearch from './Search';
import ExercisesToolbar from './Toolbar';

function Exercises() {
  const { data: exercises = [], isLoading, isError, error } = useExercises();
  const [sort, setSort] = useState<ExerciseSort>('name-asc');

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
      <ExercisesSearch value="" onChange={() => {}} />
      <ExercisesFilters value={[]} onChange={() => {}} />
      <ExercisesToolbar
        count={exercises.length}
        sort={sort}
        onSortChange={setSort}
      />
      <ExerciseList exercises={exercises} />
      <AddExerciseButton />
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
