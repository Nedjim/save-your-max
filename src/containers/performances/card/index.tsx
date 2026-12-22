import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import EditListButton from '../../../components/Buttons/EditListButton';
import { DEFAULT_CONTAINER_BACKGROUND } from '@/src/constants/colors';
import { Performance } from '@/src/types';
import Fields from './fields';

type PerformanceCardProps = {
  performance: Performance;
  exerciceId: string;
  onDelete: (id: string) => void;
};

export default function PerformanceCard(props: PerformanceCardProps) {
  const { performance, exerciceId, onDelete } = props;

  const router = useRouter();

  return (
    <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.card}>
      <Fields performance={performance} />
      <View style={styles.actions}>
        <EditListButton
          name="pencil"
          onPress={() =>
            router.push({
              pathname: '/exercises/[id]/performances/[performanceId]/edit',
              params: { id: exerciceId, performanceId: performance.id },
            })
          }
        />
        <EditListButton name="trash" onPress={() => onDelete(performance.id)} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: DEFAULT_CONTAINER_BACKGROUND,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    paddingBottom: 8,
    borderRadius: 4,
    marginBottom: 8,
  },
  actions: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
});
