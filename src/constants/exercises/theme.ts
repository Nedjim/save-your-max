import { Ionicons } from '@expo/vector-icons';
import { KeyboardTypeOptions } from 'react-native';
import { Metric } from '../../types/exercises';
import {
  ACCENT,
  ACCENT_BLUE,
  ACCENT_ORANGE,
  ACCENT_PURPLE,
  ACCENT_VIOLET,
  SURFACE_ACCENT,
  SURFACE_ELEVATED,
  SURFACE_ORANGE,
  SURFACE_PURPLE,
  SURFACE_SECONDARY,
  TEXT_MUTED,
} from '../common/colors';

export type IconName = keyof typeof Ionicons.glyphMap;

export type MetricUnit = 'kg' | 'm' | 'reps';

export const METRICS_CONFIG: Record<
  Metric,
  {
    icon: IconName;
    color: string;
    backgroundColor: string;
    unit?: MetricUnit;
    translateKey: string;
    keyboardType: KeyboardTypeOptions;
  }
> = {
  WEIGHT: {
    icon: 'barbell-outline',
    color: ACCENT,
    backgroundColor: SURFACE_ACCENT,
    unit: 'kg',
    translateKey: 'metrics.weight',
    keyboardType: 'decimal-pad',
  },
  DURATION: {
    icon: 'timer-outline',
    color: ACCENT_ORANGE,
    backgroundColor: SURFACE_ORANGE,
    translateKey: 'metrics.duration',
    keyboardType: 'number-pad',
  },
  DISTANCE: {
    icon: 'navigate-outline',
    color: ACCENT_BLUE,
    backgroundColor: SURFACE_SECONDARY,
    unit: 'm',
    translateKey: 'metrics.distance',
    keyboardType: 'decimal-pad',
  },
  REPS: {
    icon: 'pulse-outline',
    color: ACCENT_PURPLE,
    backgroundColor: SURFACE_PURPLE,
    unit: 'reps',
    translateKey: 'metrics.reps',
    keyboardType: 'number-pad',
  },
};

type ExerciseAppearance = {
  icon: IconName;
  color: string;
  backgroundColor: string;
};

const APPEARANCES = {
  weight: METRICS_CONFIG.WEIGHT,
  duration: METRICS_CONFIG.DURATION,
  distance: METRICS_CONFIG.DISTANCE,
  reps: METRICS_CONFIG.REPS,

  chargeDuration: {
    icon: 'hourglass-outline',
    color: ACCENT,
    backgroundColor: SURFACE_ACCENT,
  },
  weightDistance: {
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

export const getExerciseAppearance = (
  metrics: Metric[],
): ExerciseAppearance => {
  const hasCharge = metrics.includes('WEIGHT');
  const hasDuration = metrics.includes('DURATION');
  const hasDistance = metrics.includes('DISTANCE');
  const hasReps = metrics.includes('REPS');

  // REPS combined with another metric
  if (hasReps && metrics.length > 1) {
    return APPEARANCES.hybrid;
  }

  // Multiple metrics
  if (hasCharge && hasDuration && hasDistance) {
    return APPEARANCES.hybrid;
  }

  if (hasCharge && hasDuration) {
    return APPEARANCES.chargeDuration;
  }

  if (hasCharge && hasDistance) {
    return APPEARANCES.weightDistance;
  }

  if (hasDuration && hasDistance) {
    return APPEARANCES.endurance;
  }

  // Single metric
  if (hasCharge) {
    return APPEARANCES.weight;
  }

  if (hasDuration) {
    return APPEARANCES.duration;
  }

  if (hasDistance) {
    return APPEARANCES.distance;
  }

  if (hasReps) {
    return APPEARANCES.reps;
  }

  return APPEARANCES.default;
};
