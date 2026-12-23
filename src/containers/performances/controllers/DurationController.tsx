import { DurationPicker } from 'patine-ui';
import { Control, Controller, FieldPath } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import Label from '@/src/components/Label';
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
  setIndex: number;
};

const DurationController = (props: DurationControllerProps) => {
  const { control, setIndex } = props;
  const { t } = useTranslation();

  const name =
    `sets.${setIndex}.duration` as FieldPath<EditPerformanceFormValues>;

  return (
    <View>
      <Label
        label={t('performances.duration_label')}
        nativeId={'performance-duration_label'}
      />
      <Controller
        control={control}
        name={name}
        render={({ field: { value, onChange } }) => {
          return (
            <DurationPicker
              value={Number(value)}
              onValueChange={(duration) => onChange(String(duration))}
              showHours
              showSeconds
              display="wheel"
              variant="flat"
              itemHeight={32}
              visibleItems={2}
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
                  fontSize: 12,
                },
                selectedItemText: {
                  color: colors.text,
                  fontSize: 14,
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
    </View>
  );
};

export default DurationController;
