import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import getExerciseAppearance from '@/src/constants/exercises/metric-theme';
import { PRCalculation } from '@/src/types/exercises';

type ExerciseIconProps = {
  prCalculations: PRCalculation[];
};

const ExerciseIcon = (props: ExerciseIconProps) => {
  const { prCalculations } = props;

  const appearance = getExerciseAppearance(prCalculations);

  return (
    <View
      style={[
        styles.exerciseIcon,
        {
          backgroundColor: appearance.backgroundColor,
        },
      ]}
    >
      <Ionicons name={appearance.icon} size={28} color={appearance.color} />
    </View>
  );
};

const styles = StyleSheet.create({
  metricLabel: {
    fontSize: 11,
    fontWeight: '500',
  },
  exerciseIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ExerciseIcon;
