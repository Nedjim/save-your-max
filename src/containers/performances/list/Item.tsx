import { useRouter } from 'expo-router';
import PerformanceCard from '../../performance/Card';
import AnimatedListItem from '@/src/components/AnimatedListItem';
import { Metric } from '@/src/types/exercises';
import { Performance } from '@/src/types/performances';
import { getEnteringAnimation } from '@/src/utils/common/animations';

type PerformancesListItemProps = {
  performance: Performance;
  metrics: Metric[];
  animatedIndexes?: ReadonlyMap<string, number>;
};

export default function PerformancesListItem(props: PerformancesListItemProps) {
  const router = useRouter();

  const { performance, metrics, animatedIndexes } = props;
  const { exerciseId, id } = performance;

  const animatedIndex = animatedIndexes?.get(id);
  const entering = getEnteringAnimation(animatedIndex);

  const handlePress = () =>
    router.push({
      pathname: '/exercises/[id]/performances/[performanceId]',
      params: {
        id: exerciseId,
        performanceId: id,
      },
    });

  return (
    <AnimatedListItem entering={entering}>
      <PerformanceCard
        performance={performance}
        metrics={metrics}
        onPress={handlePress}
      />
    </AnimatedListItem>
  );
}
