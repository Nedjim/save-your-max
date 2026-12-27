import { AntDesign } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  BLACK,
  SURFACE_ALT,
  SURFACE_DARK_ALT,
  SURFACE_SLATE,
  TURQUOISE,
  WHITE,
} from '../constants/common/colors';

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
    backgroundColor: SURFACE_DARK_ALT,
    borderColor: SURFACE_ALT,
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
    borderColor: SURFACE_SLATE,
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
