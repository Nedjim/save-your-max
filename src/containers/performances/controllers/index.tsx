import { useRef, useState } from 'react';
import { Control } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import Label from '../../../components/Label';
import DateController from '../controllers/DateController';
import DurationController from '../controllers/DurationController';
import InputController from '../controllers/InputController';
import SetActions from '../stepper/SetActions';
import {
  EditPerformanceFormData,
  EditPerformanceFormValues,
  PerformanceFieldsValue,
  ScrollViewRef,
} from '@/src/types';
import Stepper from '../stepper';

type ControllersProps = {
  control: Control<EditPerformanceFormValues, unknown, EditPerformanceFormData>;
  metrics: readonly PerformanceFieldsValue[];
};

type InputMetric = Exclude<PerformanceFieldsValue, 'duration'>;

const inputsControllers: InputMetric[] = ['weight', 'reps', 'distance'];

const isInputMetric = (metric: PerformanceFieldsValue): metric is InputMetric =>
  inputsControllers.includes(metric as InputMetric);

function Controllers(props: ControllersProps) {
  const { metrics, control } = props;
  const { t } = useTranslation();
  const scrollRef = useRef<ScrollViewRef | null>(null);
  const [sets, setSets] = useState<number[]>([1]);
  const [activeSet, setActiveSet] = useState(1);

  const handleAddSet = () => {
    const nextSet = sets.length + 1;

    setSets((previousSets) => [...previousSets, nextSet]);
    setActiveSet(nextSet);

    requestAnimationFrame(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    });
  };

  const handleDeleteSet = () => {
    const updatedSets = sets
      .filter((set) => set !== activeSet)
      .map((_, index) => index + 1);

    setSets(updatedSets);

    setActiveSet(Math.min(activeSet, updatedSets.length));
  };

  return (
    <View style={styles.controllers}>
      <View style={styles.setsContainer}>
        <Stepper
          sets={sets}
          activeSet={activeSet}
          onSelectSet={setActiveSet}
          scrollRef={scrollRef}
        />
        <SetActions
          onAdd={handleAddSet}
          onDelete={handleDeleteSet}
          deleteDisabled={sets.length === 1}
        />
      </View>

      {metrics.map((metric) => (
        <View key={metric}>
          <Label
            label={t(`performances.${metric}`)}
            nativeId={`performance-${metric}`}
          />
          {isInputMetric(metric) && (
            <InputController control={control} metric={metric} />
          )}
          {metric === 'duration' && <DurationController control={control} />}
        </View>
      ))}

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
  setsContainer: {
    gap: 8,
  },
  datePicker: {
    marginBottom: 24,
  },
});

export default Controllers;
