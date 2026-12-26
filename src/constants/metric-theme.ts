import { Ionicons } from '@expo/vector-icons';
import { PRCalculation } from '@/src/types';
import { ACCENT } from './colors';

type IconName = keyof typeof Ionicons.glyphMap;

type ExerciseAppearance = {
  icon: IconName;
  color: string;
  backgroundColor: string;
};

const APPEARANCES = {
  charge: {
    icon: 'barbell-outline',
    color: ACCENT,
    backgroundColor: '#143B3D',
  },
  duration: {
    icon: 'timer-outline',
    color: '#F5B968',
    backgroundColor: '#3C3025',
  },
  distance: {
    icon: 'navigate-outline',
    color: '#48B8F4',
    backgroundColor: '#15364B',
  },
  chargeDuration: {
    icon: 'hourglass-outline',
    color: ACCENT,
    backgroundColor: '#143B3D',
  },
  chargeDistance: {
    icon: 'speedometer-outline',
    color: '#48B8F4',
    backgroundColor: '#15364B',
  },
  endurance: {
    icon: 'walk-outline',
    color: '#48B8F4',
    backgroundColor: '#15364B',
  },
  hybrid: {
    icon: 'pulse-outline',
    color: '#A78BFA',
    backgroundColor: '#302749',
  },
  default: {
    icon: 'fitness-outline',
    color: '#82969D',
    backgroundColor: '#263943',
  },
} satisfies Record<string, ExerciseAppearance>;

const getExerciseAppearance = (
  metrics: PRCalculation[],
): ExerciseAppearance => {
  const hasCharge = metrics.includes('CHARGE');
  const hasDuration = metrics.includes('DURATION');
  const hasDistance = metrics.includes('DISTANCE');

  if (hasCharge && hasDuration && hasDistance) {
    return APPEARANCES.hybrid;
  }

  if (hasCharge && hasDuration) {
    return APPEARANCES.chargeDuration;
  }

  if (hasCharge && hasDistance) {
    return APPEARANCES.chargeDistance;
  }

  if (hasDuration && hasDistance) {
    return APPEARANCES.endurance;
  }

  if (hasCharge) {
    return APPEARANCES.charge;
  }

  if (hasDuration) {
    return APPEARANCES.duration;
  }

  if (hasDistance) {
    return APPEARANCES.distance;
  }

  return APPEARANCES.default;
};

export default getExerciseAppearance;

export const METRIC_CONFIG: Record<
  PRCalculation,
  {
    label: string;
    icon: IconName;
    color: string;
    backgroundColor: string;
  }
> = {
  CHARGE: {
    label: 'Charge',
    icon: 'barbell-outline',
    color: ACCENT,
    backgroundColor: '#143B3D',
  },
  DURATION: {
    label: 'Durée',
    icon: 'timer-outline',
    color: '#F5B968',
    backgroundColor: '#3C3025',
  },
  DISTANCE: {
    label: 'Distance',
    icon: 'navigate-outline',
    color: '#48B8F4',
    backgroundColor: '#15364B',
  },
};
