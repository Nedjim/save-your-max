import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import HistoryIndicator from '@/src/components/HistoryIndicator';
import { LIST_ITEM_LAYOUT } from '@/src/constants/common/screen';
import { Exercise } from '@/src/types/exercises';
import ExerciseListItem from './Item';

type ExerciseListProps = {
  exercises: Exercise[];
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  onLoadMore: () => void;
  animatedIndexes?: ReadonlyMap<string, number>;
};

export default function ExerciseList(props: ExerciseListProps) {
  const {
    exercises,
    hasNextPage,
    isFetchingNextPage,
    onLoadMore,
    animatedIndexes,
  } = props;

  return (
    <View style={styles.container}>
      <Animated.FlatList
        data={exercises}
        keyExtractor={(exercise) => exercise.id}
        itemLayoutAnimation={LIST_ITEM_LAYOUT}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          return (
            <ExerciseListItem
              key={item.id}
              exercise={item}
              animatedIndexes={animatedIndexes}
            />
          );
        }}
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
