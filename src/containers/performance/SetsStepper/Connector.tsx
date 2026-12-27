import { StyleSheet, View } from 'react-native';
import { ACCENT, CONNECTOR } from '@/src/constants/common/colors';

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
    width: 20,
    height: 2,
    marginHorizontal: 8,
    backgroundColor: CONNECTOR,
  },
  completedConnector: {
    backgroundColor: ACCENT,
  },
});

export default Connector;
