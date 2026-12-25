import { StyleSheet, Text } from 'react-native';
import { WHITE } from '@/src/constants/colors';

const SURFACE = '#111F28';

type FilterLabelProps = {
  label: string;
  color: string;
  selected: boolean;
};

export default function FilterLabel(props: FilterLabelProps) {
  const { label, color, selected } = props;

  return (
    <Text
      style={[styles.chipText, { color }, selected && styles.selectedChipText]}
    >
      {label}
    </Text>
  );
}

const styles = StyleSheet.create({
  chipText: {
    color: WHITE,
    fontSize: 13,
    lineHeight: 18,
    marginVertical: 0,
  },
  selectedChipText: {
    color: SURFACE,
    fontWeight: '600',
  },
});
