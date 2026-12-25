import { Ionicons } from '@expo/vector-icons';
import { StyleSheet } from 'react-native';
import { Chip } from 'react-native-paper';
import { BORDER, GREY } from '@/src/constants/colors';
import FilterLabel from './Label';

const SURFACE = '#111F28';
const PRIMARY = '#20C5B5';

type ChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
};

export default function ChipFilters(props: ChipProps) {
  const { label, selected, onPress, icon } = props;

  const color = selected ? SURFACE : GREY;
  const iconColor = selected ? SURFACE : PRIMARY;

  return (
    <Chip
      selected={selected}
      showSelectedCheck={false}
      onPress={onPress}
      icon={
        icon
          ? () => <Ionicons name={icon} size={18} color={iconColor} />
          : undefined
      }
      style={[styles.chip, selected && styles.selectedChip]}
      textStyle={styles.chipText}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected }}
    >
      <FilterLabel label={label} color={color} selected={selected} />
    </Chip>
  );
}

const styles = StyleSheet.create({
  chip: {
    height: 36,
    justifyContent: 'center',
    backgroundColor: SURFACE,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 20,
  },

  selectedChip: {
    backgroundColor: PRIMARY,
    borderColor: PRIMARY,
  },

  chipText: {
    marginVertical: 0,
    fontSize: 13,
    lineHeight: 18,
  },
});
