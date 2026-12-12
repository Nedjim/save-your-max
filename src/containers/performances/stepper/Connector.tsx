import { StyleSheet, View } from 'react-native';

type ConnectorProps = {
  isCompleted: boolean;
};

const Connector = (props: ConnectorProps) => {
  const { isCompleted } = props;

  return (
    <View
      style={[styles.connector, isCompleted && styles.completedConnector]}
    />
  );
};

const styles = StyleSheet.create({
  connector: {
    width: 28,
    height: 2,
    backgroundColor: '#526174',
    marginHorizontal: 6,
  },
  completedConnector: {
    backgroundColor: '#20C5B5',
  },
});

export default Connector;
