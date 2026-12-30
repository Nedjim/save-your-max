import { NativeStackNavigationOptions, Stack, Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import {
  FadeIn,
  FadeInDown,
  FadeOut,
  LinearTransition,
  ReduceMotion,
} from 'react-native-reanimated';
import { BACKGROUND, DARK_GREY, GREY, TURQUOISE, WHITE } from './colors';

type StackScreenOptions = NonNullable<
  ComponentProps<typeof Stack>['screenOptions']
>;

export const SCREEN_TRANSITION = {
  animation: 'slide_from_right',
  animationDuration: 250,
} satisfies NativeStackNavigationOptions;

export const DEFAULT_SCREEN_OPTIONS = {
  headerStyle: {
    backgroundColor: 'transparent',
  },
  contentStyle: {
    backgroundColor: BACKGROUND,
  },
  ...SCREEN_TRANSITION,
} satisfies StackScreenOptions;

export const CHILD_SCREEN_OPTIONS = {
  ...DEFAULT_SCREEN_OPTIONS,
  headerTintColor: WHITE,
} satisfies StackScreenOptions;

export const BOTTOM_TAB_SCREEN_OPTIONS = {
  sceneStyle: {
    backgroundColor: 'transparent',
  },
  headerStyle: {
    backgroundColor: 'transparent',
  },
  headerShadowVisible: false,
  headerTitleStyle: {
    color: WHITE,
    fontSize: 22,
    fontWeight: '700',
  },
  tabBarStyle: {
    backgroundColor: 'transparent',
    borderTopColor: DARK_GREY,
  },
  tabBarActiveTintColor: TURQUOISE,
  tabBarInactiveTintColor: GREY,
} satisfies NonNullable<ComponentProps<typeof Tabs>['screenOptions']>;

export const EMPTY_ILLUSTRATION_ENTERING = FadeIn.duration(350)
  .delay(100)
  .reduceMotion(ReduceMotion.System);

export const EMPTY_CONTENT_ENTERING = FadeInDown.duration(350)
  .delay(200)
  .reduceMotion(ReduceMotion.System);

export const EMPTY_ACTION_ENTERING = FadeInDown.duration(350)
  .delay(300)
  .reduceMotion(ReduceMotion.System);

export const CARD_ENTERING = FadeInDown.springify()
  .damping(18)
  .stiffness(180)
  .reduceMotion(ReduceMotion.System);

export const CARD_EXITING = FadeOut.duration(0).reduceMotion(
  ReduceMotion.System,
);

export const CARD_LAYOUT = LinearTransition.duration(220).reduceMotion(
  ReduceMotion.System,
);

export const CARD_DELAY = 70;

export const LIST_ITEM_ENTERING = FadeInDown.springify()
  .damping(18)
  .stiffness(180)
  .reduceMotion(ReduceMotion.System);

export const LIST_ITEM_LAYOUT = LinearTransition.duration(250).reduceMotion(
  ReduceMotion.System,
);

export const LIST_ITEM_DELAY = 60;

export const INITIAL_ANIMATED_ITEMS = 4;

export const LIST_FILTER_ENTERING = FadeInDown.duration(200).reduceMotion(
  ReduceMotion.System,
);

export const METRICS_PREVIEW_LAYOUT = LinearTransition.springify()
  .damping(18)
  .stiffness(180)
  .reduceMotion(ReduceMotion.System);
