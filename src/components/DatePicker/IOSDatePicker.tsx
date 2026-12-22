import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { deviceLanguage } from '@/src/i18n';
import { DatePickerProps } from '.';

const IOSDatePicker = (props: DatePickerProps) => {
  const { date, onChange, maximumDate, ...rest } = props;

  const [selectedDate, setSelectedDate] = useState(date);

  return (
    <View style={styles.iosDatePicker}>
      <DateTimePicker
        testID="ios-date-picker"
        locale={deviceLanguage}
        value={selectedDate}
        maximumDate={maximumDate ?? new Date()}
        mode="date"
        is24Hour={true}
        themeVariant="dark"
        onValueChange={(_, newDate) => {
          if (newDate) {
            setSelectedDate(newDate);
            onChange(newDate);
          }
        }}
        {...rest}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  iosDatePicker: {
    flex: 1,
    marginBottom: 8,
  },
});

export default IOSDatePicker;
