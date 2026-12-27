import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';
import HistoryIndicator from '@/src/components/HistoryIndicator';
import { Exercise } from '@/src/types/exercises';
import ExerciseCard from './Card';

type ExerciseListProps = {
  exercises: Exercise[];
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  onLoadMore: () => void;
};

const ExerciseList = (props: ExerciseListProps) => {
  const { exercises, hasNextPage, isFetchingNextPage, onLoadMore } = props;

  const router = useRouter();

  return (
    <View style={styles.container}>
      <FlatList
        data={exercises}
        keyExtractor={(exercise) => exercise.id}
        contentContainerStyle={styles.list}
        renderItem={({ item: exercise }) => (
          <ExerciseCard
            title={exercise.title}
            metrics={exercise.prCalculations}
            onPress={() =>
              router.push({
                pathname: '/exercises/[id]',
                params: {
                  id: exercise.id,
                  title: exercise.title,
                },
              })
            }
          />
        )}
        ListFooterComponent={() => {
          if (!exercises.length) {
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
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    gap: 10,
    paddingBottom: 16,
  },
});

export default ExerciseList;
