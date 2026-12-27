import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import {
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, { FadeOut, ZoomIn } from 'react-native-reanimated';
import {
  ACCENT_TURQUOISE,
  TEXT_TERTIARY,
  TURQUOISE,
  WHITE,
} from '@/src/constants/common/colors';
import Connector from './Connector';

const DUMPING = 14;
const FADE_IN_DURATION = 500;
const FADE_OUT_DURATION = 800;

type SetItemProps = {
  value: number;
  isActive: boolean;
  isCompleted: boolean;
  index: number;
  size: number;
  onSelectSet: (key: number) => void;
};

const SetItem = (props: SetItemProps) => {
  const { value, isActive, isCompleted, index, size, onSelectSet } = props;
  const { t } = useTranslation();

  const setPositions = useRef<Record<number, { x: number; width: number }>>({});
  const shouldDisplayConnector = index < size - 1;

  const handleOnLayout = (event: LayoutChangeEvent) => {
    const { x, width } = event.nativeEvent.layout;
    setPositions.current[value] = { x, width };
  };

  return (
    <View onLayout={handleOnLayout}>
      <Animated.View
        entering={ZoomIn.springify()
          .damping(DUMPING)
          .duration(FADE_IN_DURATION)}
        exiting={FadeOut.duration(FADE_OUT_DURATION)}
        style={styles.container}
      >
        <Pressable
          onPress={() => onSelectSet(value)}
          style={[
            styles.step,
            isActive && styles.activeStep,
            isCompleted && styles.completedStep,
          ]}
          accessibilityRole="button"
          accessibilityState={{ selected: isActive }}
          accessibilityLabel={t('performances.set_item_accessibility_label', {
            value,
          })}
        >
          <Text
            style={[
              styles.stepText,
              (isActive || isCompleted) && styles.activeStepText,
            ]}
          >
            {value}
          </Text>
        </Pressable>
        {shouldDisplayConnector && <Connector isCompleted={isCompleted} />}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  step: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    backgroundColor: 'transparent',
    borderColor: TURQUOISE,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeStep: {
    backgroundColor: ACCENT_TURQUOISE,
  },
  completedStep: {
    backgroundColor: 'transparent',
  },
  stepText: {
    color: TEXT_TERTIARY,
    fontSize: 14,
    fontWeight: '600',
  },
  activeStepText: {
    color: WHITE,
  },
});

export default SetItem;
