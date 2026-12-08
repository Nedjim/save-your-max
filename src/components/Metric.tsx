import { AntDesign } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BLACK, TURQUOISE, WHITE } from '../constants/colors';

type MetricProps = {
  label: string;
  icon: React.ComponentProps<typeof AntDesign>['name'];
  selected: boolean;
  onPress: () => void;
};

export default function Metric(props: MetricProps) {
  const { label, icon, selected, onPress } = props;

  return (
    <Pressable onPress={onPress} style={{ width: '48%' }}>
      <View style={styles.metric}>
        <AntDesign name={icon} size={18} color={TURQUOISE} />
        <Text style={styles.label}>{label}</Text>
        <View style={[styles.checkbox, selected && styles.checkboxSelected]}>
          {selected && <Text style={styles.check}>✓</Text>}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  metric: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 8,
    borderWidth: 1,
    borderRadius: 14,
    backgroundColor: '#111C27',
    borderColor: '#1C2A38',
  },

  label: {
    flex: 1,
    color: WHITE,
    fontSize: 14,
    flexShrink: 1,
  },

  checkbox: {
    width: 21,
    height: 21,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#344454',
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkboxSelected: {
    backgroundColor: TURQUOISE,
    borderColor: TURQUOISE,
  },

  check: {
    color: BLACK,
    fontSize: 14,
    fontWeight: '700',
  },
});
