import { useRouter } from 'expo-router';
import ExerciseCard from '../../exercise/Card';
import AnimatedListItem from '@/src/components/AnimatedListItem';
import { Exercise } from '@/src/types/exercises';
import { getEnteringAnimation } from '@/src/utils/common/animations';

type ExerciseListItemProps = {
  exercise: Exercise;
  animatedIndexes?: ReadonlyMap<string, number>;
};

export default function ExerciseListItem(props: ExerciseListItemProps) {
  const router = useRouter();
  const { exercise, animatedIndexes } = props;
  const { id, title } = exercise;

  const animatedIndex = animatedIndexes?.get(exercise.id);
  const entering = getEnteringAnimation(animatedIndex);

  const handlePress = () =>
    router.push({
      pathname: '/exercises/[id]',
      params: {
        id,
        title,
      },
    });

  return (
    <AnimatedListItem entering={entering}>
      <ExerciseCard
        title={exercise.title}
        metrics={exercise.metrics}
        onPress={handlePress}
      />
    </AnimatedListItem>
  );
}
