import { useLocalSearchParams, useRouter } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';
import { Exercise } from '@/src/types';
import ExerciseCard from './Card';

type ExerciseListProps = {
  exercises: Exercise[];
};

function ExerciseList(props: ExerciseListProps) {
  const { exercises } = props;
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
  },
});

export default ExerciseList;
