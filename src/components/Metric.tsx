import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  ACCENT,
  BLACK,
  BORDER,
  SURFACE_SLATE,
  TURQUOISE,
  WHITE,
} from '../constants/common/colors';
import { IconName } from '../constants/exercises/metric-theme';

type MetricProps = {
  label: string;
  icon: IconName;
  color: string;
  selected: boolean;
  onPress: () => void;
};

export default function Metric(props: MetricProps) {
  const { label, icon, color, selected, onPress } = props;

  return (
    <Pressable onPress={onPress} style={{ width: '48%' }}>
      <View style={[styles.metric, selected && styles.metricSelected]}>
        <Ionicons name={icon} size={20} color={color} />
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
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
    borderColor: BORDER,
  },

  metricSelected: {
    borderColor: ACCENT,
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
