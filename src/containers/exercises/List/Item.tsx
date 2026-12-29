import { useRouter } from 'expo-router';
import AnimatedListItem from '@/src/components/AnimatedListItem';
import { Exercise } from '@/src/types/exercises';
import { getEnteringAnimation } from '@/src/utils/common/animations';
import ExerciseCard from './Card';

type ExerciseListItemProps = {
  exercise: Exercise;
  animatedIndexes?: ReadonlyMap<string, number>;
};

export default function ExerciseListItem(props: ExerciseListItemProps) {
  const router = useRouter();
  const { exercise, animatedIndexes } = props;
  const { id, title, metrics } = exercise;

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
      <ExerciseCard title={title} metrics={metrics} onPress={handlePress} />
    </AnimatedListItem>
  );
}
