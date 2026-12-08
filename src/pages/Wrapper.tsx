import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

type WrapperProps = { children: ReactNode };

const Wrapper = (props: WrapperProps) => {
  const { children } = props;

  return <View style={styles.wrapper}>{children}</View>;
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    padding: 16,
  },
});

export default Wrapper;
