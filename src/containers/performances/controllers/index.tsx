import { useRef, useState } from 'react';
import { Control } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import Label from '../../../components/Label';
import DateController from '../controllers/DateController';
import DurationController from '../controllers/DurationController';
import InputController from '../controllers/InputController';
import AddButton from '@/src/components/Buttons/AddButton';
import DeleteButton from '@/src/components/Buttons/DeleteButton';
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
      <Stepper
        sets={sets}
        activeSet={activeSet}
        onSelectSet={setActiveSet}
        scrollRef={scrollRef}
      />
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

      <View style={styles.setActions}>
        <AddButton
          label={t('performances.add_new_set')}
          onPress={handleAddSet}
        />
        <DeleteButton
          label={t('performances.delete_set')}
          onPress={handleDeleteSet}
          disabled={sets.length === 1}
        />
      </View>

      <View style={styles.datePicker}>
        <Label label={t('performances.date')} nativeId="performance-date" />
        <DateController control={control} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  controllers: {
    gap: 32,
  },
  setActions: {
    display: 'flex',
    justifyContent: 'center',
    gap: 32,
  },
  datePicker: {
    marginBottom: 24,
  },
});

export default Controllers;
