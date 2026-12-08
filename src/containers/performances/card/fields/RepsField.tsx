import { StyleSheet, Text } from 'react-native';
import { DEFAULT_TEXT_COLOR, GREY } from '@/src/constants/colors';

type RepsFieldProps = {
  value: number;
};

const RepsField = (props: RepsFieldProps) => {
  const { value } = props;

  return (
    <Text style={[styles.text, styles.defaultTextColor]}>{value} reps</Text>
  );
};

const styles = StyleSheet.create({
  defaultTextColor: {
    color: DEFAULT_TEXT_COLOR,
  },
  text: {
    color: GREY,
  },
});

export default RepsField;
