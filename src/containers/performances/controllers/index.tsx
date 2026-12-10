import { Control } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import Label from '../../../components/Label';
import DateController from '../controllers/DateController';
import DurationController from '../controllers/DurationController';
import InputController from '../controllers/InputController';
import {
  EditPerformanceFormData,
  EditPerformanceFormValues,
  PerformanceFieldsValue,
} from '@/src/types';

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

  return (
    <View style={styles.fields}>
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
  fields: {
    gap: 16,
  },
  datePicker: {
    marginBottom: 24,
  },
});

export default Controllers;
