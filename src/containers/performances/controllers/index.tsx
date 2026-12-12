import { useRef, useState } from 'react';
import { Control } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import { Button } from 'react-native-paper';
import Label from '../../../components/Label';
import DateController from '../controllers/DateController';
import DurationController from '../controllers/DurationController';
import InputController from '../controllers/InputController';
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

  return (
    <View style={styles.fields}>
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

      <Button
        accessibilityLabel={t('performances.add_new_set')}
        onPress={handleAddSet}
        mode="text"
      >
        {t('performances.add_new_set')}
      </Button>

      <View style={styles.datePicker}>
        <Label label={t('performances.date')} nativeId="performance-date" />
        <DateController control={control} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fields: {
    gap: 16,
  },
  datePicker: {
    marginBottom: 24,
  },
});

export default Controllers;
