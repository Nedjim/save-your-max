import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import EditListButton from '../../../components/Buttons/EditListButton';
import DateField from './fields/DateField';
import DurationField from './fields/DurationField';
import RepsField from './fields/RepsField';
import WeightField from './fields/WeightField';
import { DEFAULT_CONTAINER_BACKGROUND } from '@/src/constants/colors';
import { Performance } from '@/src/types';

type PerformanceCardProps = {
  performance: Performance;
  onUpdate: (performance: Performance) => void;
  onDelete: (id: string) => void;
};

export default function PerformanceCard(props: PerformanceCardProps) {
  const { performance, onUpdate, onDelete } = props;
  const { weight, reps, duration, date } = performance;

  return (
    <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.card}>
      <View style={styles.details}>
        <DateField date={date} />
        {weight && <WeightField value={weight} />}
        {reps && <RepsField value={reps} />}
        {duration && <DurationField value={duration} />}
      </View>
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
  details: {
    display: 'flex',
    gap: 12,
  },
  actions: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
});
