import { useEffect, useRef } from 'react';
import {
  LayoutChangeEvent,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { ScrollViewRef } from '@/src/types';
import SetItem from './SetItem';

type SetsProps = {
  sets: number[];
  scrollRef: React.RefObject<ScrollViewRef | null>;
  onSelectSet: (setNumber: number) => void;
  setContainerWidth: (key: number) => void;
  setContentWidth: (key: number) => void;
  setScrollX: (key: number) => void;
  containerWidth: number;
  activeSet: number;
  scrollX: number;
};

export default function Sets(props: SetsProps) {
  const {
    scrollRef,
    sets,
    onSelectSet,
    setContainerWidth,
    setContentWidth,
    containerWidth,
    activeSet,
    setScrollX,
    scrollX,
  } = props;

  const setPositions = useRef<Record<number, { x: number; width: number }>>({});

  const ensureActiveSetVisible = (value: number) => {
    const position = setPositions.current[value];

    if (!position || !containerWidth) return;

    const left = position.x;
    const right = position.x + position.width;
    const visibleLeft = scrollX;
    const visibleRight = scrollX + containerWidth;

    if (left < visibleLeft) {
      scrollRef.current?.scrollTo({
        x: left,
        animated: true,
      });
    } else if (right > visibleRight) {
      scrollRef.current?.scrollTo({
        x: right - containerWidth,
        animated: true,
      });
    }
  };

  const handleOnScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setScrollX(event.nativeEvent.contentOffset.x);
  };

  const handleOnLayout = (event: LayoutChangeEvent) => {
    const width = event.nativeEvent.layout.width;
    setContainerWidth(width);
  };

  const handleOnContentSizeChange = (width: number) => {
    setContentWidth(width);
  };

  useEffect(() => {
    ensureActiveSetVisible(activeSet);
  }, [activeSet]);

  const handleSelectSet = (value: number) => {
    onSelectSet(value);

    requestAnimationFrame(() => {
      ensureActiveSetVisible(value);
    });
  };

  return (
    <ScrollView
      ref={scrollRef}
      horizontal
      showsHorizontalScrollIndicator={false}
      onScroll={handleOnScroll}
      scrollEventThrottle={16}
      onLayout={handleOnLayout}
      onContentSizeChange={handleOnContentSizeChange}
      contentContainerStyle={styles.scrollContent}
    >
      {sets.map((value, index) => {
        const isActive = value === activeSet;
        const isCompleted = value < activeSet;
        const size = sets.length;

        return (
          <SetItem
            key={value}
            isActive={isActive}
            isCompleted={isCompleted}
            size={size}
            index={index}
            value={value}
            onSelectSet={handleSelectSet}
          />
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
