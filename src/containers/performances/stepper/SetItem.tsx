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
import { TURQUOISE, WHITE } from '@/src/constants/colors';
import Connector from './Connector';

const DUMPING = 14;
const DURATION = 500;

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
    <View style={styles.stepContainer} onLayout={handleOnLayout}>
      <Animated.View
        entering={ZoomIn.springify().damping(DUMPING).duration(DURATION)}
        exiting={FadeOut.duration(DURATION)}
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
      </Animated.View>

      {shouldDisplayConnector && <Connector isCompleted={isCompleted} />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  stepContainer: {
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
    backgroundColor: '#12AFA0',
  },
  completedStep: {
    backgroundColor: 'transparent',
  },
  stepText: {
    color: '#AAB5C4',
    fontSize: 14,
    fontWeight: '600',
  },
  activeStepText: {
    color: WHITE,
  },
});

export default SetItem;
