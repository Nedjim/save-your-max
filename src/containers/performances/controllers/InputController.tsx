import { Control, Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import Input from '@/src/components/Input';
import { WHITE } from '@/src/constants/colors';
import {
  EditPerformanceFormData,
  EditPerformanceFormValues,
  PerformanceFieldsValue,
} from '@/src/types';

type InputControllerProps = {
  control: Control<EditPerformanceFormValues, unknown, EditPerformanceFormData>;
  metric: Exclude<PerformanceFieldsValue, 'duration'>;
};

export default function InputController(props: InputControllerProps) {
  const { control, metric } = props;
  const { t } = useTranslation();

  return (
    <Controller
      control={control}
      name={metric}
      render={({ field: { value, onChange } }) => (
        <View style={styles.container}>
          <View style={styles.inputContainer}>
            <Input
              value={value ? String(value) : ''}
              onChange={onChange}
              id={`performance-${metric}`}
              placeholder={t(`performances.${metric}_placeholder`)}
            />
          </View>

          <Text style={styles.unit}>{t(`performances.${metric}_unit`)}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  inputContainer: {
    width: 220,
  },
  unit: {
    color: WHITE,
    fontSize: 16,
    fontWeight: '500',
  },
});
