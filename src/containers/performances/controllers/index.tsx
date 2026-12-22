import { useRef, useState } from 'react';
import { Control, useFieldArray, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import Label from '../../../components/Label';
import DateController from '../controllers/DateController';
import SetActions from '../stepper/SetActions';
import {
  EditPerformanceFormData,
  EditPerformanceFormValues,
  PerformanceFieldsValue,
  ScrollViewRef,
} from '@/src/types';
import { hasSetMeasurements } from '@/src/utils/performances';
import Stepper from '../stepper';
import DurationController from './DurationController';
import InputController from './InputController';

type ControllersProps = {
  control: Control<EditPerformanceFormValues, unknown, EditPerformanceFormData>;
  metrics: readonly PerformanceFieldsValue[];
};

function Controllers(props: ControllersProps) {
  const { metrics, control } = props;
  const { t } = useTranslation();
  const scrollRef = useRef<ScrollViewRef | null>(null);
  const [activeSet, setActiveSet] = useState(1);

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'sets',
  });

  const handleAddSet = () => {
    append({ ...defaultSet });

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

  const defaultSet = Object.fromEntries(metrics.map((metric) => [metric, '']));

  const isAddSetDisabled = !hasSetMeasurements(currentSet);
  const isDeleteDisabled = fields.length === 1;
  const setIndex = activeSet - 1;

  return (
    <View style={styles.controllers}>
      <Stepper
        sets={fields.map((_, index) => index + 1)}
        activeSet={activeSet}
        onSelectSet={setActiveSet}
        scrollRef={scrollRef}
      />

      {metrics.includes('duration') && (
        <View>
          <Label
            label={t('performances.duration_label')}
            nativeId={'performance-duration_label'}
          />
          <DurationController control={control} setIndex={setIndex} />
        </View>
      )}

      <View style={styles.inputMetrics}>
        {metrics.includes('weight') && (
          <View>
            <Label
              label={t('performances.weight_label')}
              nativeId={'performance-weight_label'}
            />
            <InputController
              control={control}
              metric={'weight'}
              setIndex={setIndex}
            />
          </View>
        )}

        {metrics.includes('reps') && (
          <View>
            <Label
              label={t('performances.reps_label')}
              nativeId={'performance-reps_label'}
            />
            <InputController
              control={control}
              metric={'reps'}
              setIndex={setIndex}
            />
          </View>
        )}

        {metrics.includes('distance') && (
          <View>
            <Label
              label={t('performances.distance_label')}
              nativeId={'performance-distance_label'}
            />
            <InputController
              control={control}
              metric={'distance'}
              setIndex={setIndex}
            />
          </View>
        )}
      </View>

      <SetActions
        onAdd={handleAddSet}
        onDelete={handleDeleteSet}
        addDisabled={isAddSetDisabled}
        deleteDisabled={isDeleteDisabled}
      />

      <View style={styles.datePicker}>
        <Label label={t('performances.date')} nativeId="performance-date" />
        <DateController control={control} />
      </View>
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
  datePicker: {
    marginBottom: 24,
  },
});

export default Controllers;
