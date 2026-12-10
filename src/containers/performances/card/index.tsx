import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import EditListButton from '../../../components/Buttons/EditListButton';
import { DEFAULT_CONTAINER_BACKGROUND } from '@/src/constants/colors';
import { Performance } from '@/src/types';
import Fields from './fields';

type PerformanceCardProps = {
  performance: Performance;
  onUpdate: (performance: Performance) => void;
  onDelete: (id: string) => void;
};

export default function PerformanceCard(props: PerformanceCardProps) {
  const { performance, onUpdate, onDelete } = props;

  return (
    <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.card}>
      <Fields performance={performance} />
      <View style={styles.actions}>
        <EditListButton name="pencil" onPress={() => onUpdate(performance)} />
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
