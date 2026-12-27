import { Control, Controller } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import DatePicker from '@/src/components/DatePicker';
import { today } from '@/src/constants/common/date';
import {
  EditPerformanceFormData,
  EditPerformanceFormValues,
} from '@/src/types/performances/forms';

type DateControllerProps = {
  control: Control<EditPerformanceFormValues, unknown, EditPerformanceFormData>;
};

const DateController = (props: DateControllerProps) => {
  const { control } = props;

  return (
    <View style={styles.datePicker}>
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
  );
};

const styles = StyleSheet.create({
  datePicker: {
    marginBottom: 24,
  },
});

export default DateController;
