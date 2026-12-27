import { Ionicons } from '@expo/vector-icons';
import { PRCalculation } from '../../types/exercises';
import {
  ACCENT,
  ACCENT_BLUE,
  ACCENT_ORANGE,
  ACCENT_VIOLET,
  SURFACE_ACCENT,
  SURFACE_ELEVATED,
  SURFACE_ORANGE,
  SURFACE_PURPLE,
  SURFACE_SECONDARY,
  TEXT_MUTED,
} from '../common/colors';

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
    backgroundColor: SURFACE_ACCENT,
  },
  duration: {
    icon: 'timer-outline',
    color: ACCENT_ORANGE,
    backgroundColor: SURFACE_ORANGE,
  },
  distance: {
    icon: 'navigate-outline',
    color: ACCENT_BLUE,
    backgroundColor: SURFACE_SECONDARY,
  },
  chargeDuration: {
    icon: 'hourglass-outline',
    color: ACCENT,
    backgroundColor: SURFACE_ACCENT,
  },
  chargeDistance: {
    icon: 'speedometer-outline',
    color: ACCENT_BLUE,
    backgroundColor: SURFACE_SECONDARY,
  },
  endurance: {
    icon: 'walk-outline',
    color: ACCENT_BLUE,
    backgroundColor: SURFACE_SECONDARY,
  },
  hybrid: {
    icon: 'pulse-outline',
    color: ACCENT_VIOLET,
    backgroundColor: SURFACE_PURPLE,
  },
  default: {
    icon: 'fitness-outline',
    color: TEXT_MUTED,
    backgroundColor: SURFACE_ELEVATED,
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
    backgroundColor: SURFACE_ACCENT,
  },
  DURATION: {
    label: 'Durée',
    icon: 'timer-outline',
    color: ACCENT_ORANGE,
    backgroundColor: SURFACE_ORANGE,
  },
  DISTANCE: {
    label: 'Distance',
    icon: 'navigate-outline',
    color: ACCENT_BLUE,
    backgroundColor: SURFACE_SECONDARY,
  },
};
