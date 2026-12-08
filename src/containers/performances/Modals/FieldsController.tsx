import { Control, Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import Input from '../../../components/Input';
import Label from '../../../components/Label';
import DatePicker from '@/src/components/DatePicker';
import {
  EditPerformanceFormData,
  EditPerformanceFormValues,
  PerformanceFieldsValue,
} from '@/src/types';
import { today } from '@/src/utils/date';

type FieldsControllerProps = {
  control: Control<EditPerformanceFormValues, unknown, EditPerformanceFormData>;
  metrics: readonly PerformanceFieldsValue[];
};

function FieldsController(props: FieldsControllerProps) {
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
          <Controller
            control={control}
            name={metric}
            render={({ field: { value, onChange } }) => (
              <Input
                value={value}
                onChange={onChange}
                id={`performance-${metric}`}
                placeholder={t(`performances.${metric}_placeholder`)}
              />
            )}
          />
        </View>
      ))}
      <View style={styles.datePicker}>
        <Label label={t('performances.date')} nativeId="performance-date" />
        <Controller
          control={control}
          name="date"
          render={({ field: { value, onChange } }) => {
            const date = value ? new Date(value) : today;

            return (
              <DatePicker
                date={date}
                onChange={(newDate) => {
                  onChange(newDate.toISOString());
                }}
              />
            );
          }}
        />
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

export default FieldsController;
