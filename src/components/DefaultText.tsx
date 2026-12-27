import { StyleSheet, Text, TextProps } from 'react-native';
import { WHITE } from '@/src/constants/common/colors';

const DefaultText = (props: TextProps) => {
  const { style, ...rest } = props;

  return <Text {...rest} style={[styles.text, style]} />;
};

const styles = StyleSheet.create({
  text: {
    color: WHITE,
  },
});

export default DefaultText;
