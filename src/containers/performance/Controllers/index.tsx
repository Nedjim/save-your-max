import { useRef, useState } from 'react';
import { Control, useFieldArray, useWatch } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import SetActions from '../SetsStepper/SetActions';
import { ScrollViewRef } from '@/src/types/common/ui';
import {
  EditPerformanceFormData,
  EditPerformanceFormValues,
  PerformanceFieldsValue,
} from '@/src/types/performances/forms';
import { hasSetMeasurements } from '@/src/utils/performances/sets';
import SetsStepper from '../SetsStepper';
import DateController from './DateController';
import DurationController from './DurationController';
import InputController from './InputController';
import RestController from './RestController';

const DEFAULT_SET: EditPerformanceFormValues['sets'][number] = {
  weight: '',
  reps: '',
  duration: '',
  distance: '',
};

type PerformanceControllersProps = {
  control: Control<EditPerformanceFormValues, unknown, EditPerformanceFormData>;
  metrics: readonly PerformanceFieldsValue[];
};

export default function PerformanceControllers(
  props: PerformanceControllersProps,
) {
  const { metrics, control } = props;
  const scrollRef = useRef<ScrollViewRef | null>(null);
  const [activeSet, setActiveSet] = useState(1);

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'sets',
  });

  const handleAddSet = () => {
    append({ ...DEFAULT_SET });

    const nextSet = fields.length + 1;
    setActiveSet(nextSet);

    requestAnimationFrame(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    });
  };

  const handleDeleteSet = () => {
    if (fields.length <= 1) return;

    const setIndex = activeSet - 1;

    remove(setIndex);
    setActiveSet(Math.min(activeSet, fields.length - 1));
  };

  const currentSet = useWatch({
    control,
    name: `sets.${activeSet - 1}`,
  });

  const isAddSetDisabled = !hasSetMeasurements(currentSet);
  const isDeleteDisabled = fields.length === 1;
  const setIndex = activeSet - 1;

  return (
    <View style={styles.controllers}>
      <DateController control={control} />
      <SetsStepper
        sets={fields.map((_, index) => index + 1)}
        activeSet={activeSet}
        onSelectSet={setActiveSet}
        scrollRef={scrollRef}
      />
      {metrics.includes('duration') && (
        <DurationController control={control} setIndex={setIndex} />
      )}
      <View style={styles.inputMetrics}>
        {metrics.includes('weight') && (
          <InputController
            control={control}
            metric="weight"
            setIndex={setIndex}
            decimal
          />
        )}
        {metrics.includes('reps') && (
          <InputController
            control={control}
            metric="reps"
            setIndex={setIndex}
            numericOnly
          />
        )}
        {metrics.includes('distance') && (
          <InputController
            control={control}
            metric="distance"
            setIndex={setIndex}
            decimal
          />
        )}
      </View>
      <SetActions
        onAdd={handleAddSet}
        onDelete={handleDeleteSet}
        addDisabled={isAddSetDisabled}
        deleteDisabled={isDeleteDisabled}
      />

      <RestController control={control} />
    </View>
  );
}

const styles = StyleSheet.create({
  controllers: {
    gap: 24,
  },
  inputMetrics: {
    display: 'flex',
    flexDirection: 'row',
    gap: 16,
  },
});
