import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import { Chip } from 'react-native-paper';
import {
  ACCENT,
  BORDER,
  GREY,
  SURFACE_DARK,
} from '@/src/constants/common/colors';
import { PRCalculation } from '@/src/types/exercises';
import FilterLabel from './Label';

type ChipProps = {
  value?: PRCalculation;
  selected: boolean;
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
};

export default function ChipFilters(props: ChipProps) {
  const { t } = useTranslation();

  const { value, selected, onPress, icon } = props;

  const color = selected ? SURFACE_DARK : GREY;
  const iconColor = selected ? SURFACE_DARK : ACCENT;
  const label = value ? t(`metrics.${value.toLowerCase()}`) : t('metrics.all');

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
    backgroundColor: SURFACE_DARK,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 20,
  },

  selectedChip: {
    backgroundColor: ACCENT,
    borderColor: ACCENT,
  },

  chipText: {
    marginVertical: 0,
    fontSize: 13,
    lineHeight: 18,
  },
});
