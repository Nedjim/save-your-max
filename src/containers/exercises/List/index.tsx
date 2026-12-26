import { useLocalSearchParams, useRouter } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';
import HistoryIndicator from '@/src/components/HistoryIndicator';
import { Exercise } from '@/src/types';
import ExerciseCard from './Card';

type ExerciseListProps = {
  exercises: Exercise[];
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  onLoadMore?: () => void;
};

function ExerciseList(props: ExerciseListProps) {
  const {
    exercises,
    hasNextPage = false,
    isFetchingNextPage = false,
    onLoadMore,
  } = props;

  const router = useRouter();
  const { exerciseId } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <FlatList
        data={exercises}
        keyExtractor={(exercise) => exercise.id}
        contentContainerStyle={styles.list}
        renderItem={({ item: exercise }) => {
          const { id, title, prCalculations } = exercise;

          return (
            <ExerciseCard
              title={title}
              metrics={prCalculations}
              onPress={() => {
                router.push({
                  pathname: '/exercises/[id]',
                  params: { id, title },
                });
              }}
            />
          );
        }}
        extraData={exerciseId}
        ListFooterComponent={
          exercises.length > 0 ? (
            <HistoryIndicator
              variant={hasNextPage ? 'load-more' : 'end'}
              loading={hasNextPage && isFetchingNextPage}
              onPress={hasNextPage ? onLoadMore : undefined}
            />
          ) : undefined
        }
      />
    </View>
  );
}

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
