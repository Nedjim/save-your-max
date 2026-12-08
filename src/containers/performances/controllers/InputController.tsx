import { Control, Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import Input from '@/src/components/Input';
import {
  EditPerformanceFormData,
  EditPerformanceFormValues,
  PerformanceFieldsValue,
} from '@/src/types';

type InputControllerProps = {
  control: Control<EditPerformanceFormValues, unknown, EditPerformanceFormData>;
  metric: PerformanceFieldsValue;
};

export default function InputController(props: InputControllerProps) {
  const { control, metric } = props;
  const { t } = useTranslation();

  return (
    <Controller
      control={control}
      name={metric}
      render={({ field: { value, onChange } }) => (
        <Input
          value={String(value)}
          onChange={onChange}
          id={`performance-${metric}`}
          placeholder={t(`performances.${metric}_placeholder`)}
        />
      )}
    />
  );
}
