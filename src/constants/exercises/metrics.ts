import {
  FadeIn,
  FadeInDown,
  FadeOut,
  LinearTransition,
  ReduceMotion,
} from 'react-native-reanimated';
import { Metric } from '@/src/types/exercises';

export const METRIC_UNITS = {
  WEIGHT: 'kg',
  REPS: 'reps',
  DURATION: 'min',
  DISTANCE: 'm',
} as const satisfies Record<Metric, string>;

export const PREVIEW_VALUES: Record<Metric, string> = {
  WEIGHT: '80',
  REPS: '15',
  DURATION: '02:30',
  DISTANCE: '250',
};

export const LAYOUT = LinearTransition.springify()
  .damping(18)
  .stiffness(180)
  .reduceMotion(ReduceMotion.System);

export const PREVIEW_ENTERING = FadeInDown.duration(350).reduceMotion(
  ReduceMotion.System,
);

export const PREVIEW_EXITING = FadeOut.duration(0).reduceMotion(
  ReduceMotion.System,
);

export const CARD_ENTERING = FadeInDown.springify()
  .damping(18)
  .stiffness(180)
  .reduceMotion(ReduceMotion.System);

export const CARD_EXITING = FadeOut.duration(0).reduceMotion(
  ReduceMotion.System,
);

export const FADE_IN = FadeIn.duration(220).reduceMotion(ReduceMotion.System);
