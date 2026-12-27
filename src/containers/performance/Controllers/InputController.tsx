import { Control, Controller, FieldPath } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import Input from '@/src/components/Input';
import Label from '@/src/components/Label';
import {
  EditPerformanceFormData,
  EditPerformanceFormValues,
  PerformanceFieldsValue,
} from '@/src/types/performances/forms';

type InputControllerProps = {
  control: Control<EditPerformanceFormValues, unknown, EditPerformanceFormData>;
  metric: Exclude<PerformanceFieldsValue, 'duration'>;
  setIndex: number;
  numericOnly?: boolean;
  decimal?: boolean;
};

export default function InputController(props: InputControllerProps) {
  const { control, metric, setIndex, ...rest } = props;
  const { t } = useTranslation();

  const name =
    `sets.${setIndex}.${metric}` as FieldPath<EditPerformanceFormValues>;

  return (
    <View>
      <Label
        label={t(`performances.${metric}_label`)}
        nativeId={`performance-${metric}_label`}
      />
      <Controller
        control={control}
        name={name}
        render={({ field: { value, onChange } }) => {
          return (
            <View style={styles.container}>
              <View style={styles.inputContainer}>
                <Input
                  value={String(value ?? '')}
                  onChange={onChange}
                  id={`performance-${metric}`}
                  placeholder={t(`performances.${metric}_placeholder`)}
                  {...rest}
                />
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  inputContainer: {
    width: 100,
  },
});
