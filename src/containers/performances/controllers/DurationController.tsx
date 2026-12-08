import { DurationPicker } from 'patine-ui';
import { Control, Controller } from 'react-hook-form';
import { WHITE } from '@/src/constants/colors';
import {
  EditPerformanceFormData,
  EditPerformanceFormValues,
} from '@/src/types';

const colors = {
  text: WHITE,
  textSecondary: '#9CA3AF',
  primary: '#6366F1',
  background: '#111827',
};

type DurationControllerProps = {
  control: Control<EditPerformanceFormValues, unknown, EditPerformanceFormData>;
};

const DurationController = (props: DurationControllerProps) => {
  const { control } = props;

  return (
    <Controller
      control={control}
      name="duration"
      render={({ field: { value, onChange } }) => {
        return (
          <DurationPicker
            value={Number(value)}
            onValueChange={onChange}
            showHours
            showSeconds
            display="wheel"
            variant="flat"
            itemHeight={44}
            visibleItems={5}
            loop
            labels={{
              hours: 'h',
              minutes: 'min',
              seconds: 's',
            }}
            styles={{
              container: {
                backgroundColor: 'transparent',
              },
              itemText: {
                color: colors.textSecondary,
                fontSize: 18,
              },
              selectedItemText: {
                color: colors.text,
                fontSize: 24,
                fontWeight: '700',
              },
              disabledItemText: {
                opacity: 0.3,
              },
              indicator: {
                backgroundColor: colors.primary + '12',
                borderRadius: 12,
              },
              separator: {
                color: colors.textSecondary,
              },
            }}
          />
        );
      }}
    />
  );
};

export default DurationController;
