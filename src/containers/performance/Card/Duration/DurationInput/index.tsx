import { Ionicons } from '@expo/vector-icons';
import { formatDuration } from 'patine-ui';
import { Pressable, StyleSheet, View } from 'react-native';
import DefaultText from '@/src/components/DefaultText';
import {
  SURFACE_DARK,
  SURFACE_RAISED,
  TEXT_MUTED,
  TURQUOISE,
  WHITE,
} from '@/src/constants/common/colors';

type DurationInputProps = {
  value?: number;
  expanded: boolean;
  onPress: () => void;
};

export function DurationInput(props: DurationInputProps) {
  const { value, expanded, onPress } = props;

  const label = value == null ? '_' : formatDuration(value);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ expanded }}
      onPress={onPress}
      style={[styles.input, styles.trigger, expanded && styles.active]}
    >
      <View style={styles.iconContainer} />
      <DefaultText style={styles.value}>{label}</DefaultText>
      <View style={styles.iconContainer}>
        <Ionicons
          name={expanded ? 'chevron-up' : 'chevron-down'}
          size={14}
          color={TEXT_MUTED}
        />
      </View>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  input: {
    minWidth: 100,
    minHeight: 32,
    borderWidth: 1,
    borderRadius: 12,
    fontSize: 12,
    fontVariant: ['tabular-nums'],
    color: WHITE,
    borderColor: SURFACE_RAISED,
    backgroundColor: SURFACE_DARK,
  },
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  active: {
    borderColor: TURQUOISE,
  },
  value: {
    flex: 1,
    textAlign: 'center',
    fontSize: 14,
    fontVariant: ['tabular-nums'],
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
