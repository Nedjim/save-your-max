import type {
    ComponentProps,
    PropsWithChildren,
  } from 'react';
  import Animated from 'react-native-reanimated';
  
  type AnimatedListItemProps = PropsWithChildren<{
    entering?: ComponentProps<
      typeof Animated.View
    >['entering'];
  }>;
  
  export default function AnimatedListItem({
    entering,
    children,
  }: AnimatedListItemProps) {
    return (
      <Animated.View entering={entering}>
        {children}
      </Animated.View>
    );
  }