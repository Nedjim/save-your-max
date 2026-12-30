import { Control } from 'react-hook-form';
import { StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import CardSetHeader from '../../Card/SetHeader';
import MetricsCardControllers from '../../Controllers/Metrics';
import {
  CARD,
  DARK_BLUE_TEAL,
  DEEP_TEAL,
  SURFACE_RAISED,
} from '@/src/constants/common/colors';
import {
  CARD_ENTERING,
  CARD_EXITING,
  CARD_LAYOUT,
} from '@/src/constants/common/screen';
import {
  EditPerformanceFormData,
  EditPerformanceFormValues,
  PerformanceMetric,
} from '@/src/types/performances/forms';

type PerformanceSetCardProps = {
  control: Control<EditPerformanceFormValues, unknown, EditPerformanceFormData>;
  index: number;
  metrics: PerformanceMetric[];
  active: boolean;
  durationExpanded: boolean;
  onToggleDuration: () => void;
  onRemove: () => void;
  canRemove: boolean;
};

export default function PerformanceSetCard(props: PerformanceSetCardProps) {
  const {
    control,
    index,
    metrics,
    active,
    durationExpanded,
    onToggleDuration,
    onRemove,
    canRemove,
  } = props;

  return (
    <Animated.View
      entering={CARD_ENTERING}
      exiting={CARD_EXITING}
      layout={CARD_LAYOUT}
      style={[styles.card, active && styles.active]}
    >
      <CardSetHeader
        index={index}
        active={active}
        canRemove={canRemove}
        onRemove={onRemove}
      />
      <MetricsCardControllers
        control={control}
        metrics={metrics}
        index={index}
        durationExpanded={durationExpanded}
        onToggleDuration={onToggleDuration}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 20,
    backgroundColor: CARD,
    borderColor: SURFACE_RAISED,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
  },
  active: {
    backgroundColor: DARK_BLUE_TEAL,
    borderColor: DEEP_TEAL,
  },
});
