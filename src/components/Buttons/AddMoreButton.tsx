import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';
import { ACCENT, BLACK, SURFACE_DEEP } from '@/src/constants/common/colors';

type AddMoreButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
};

export default function AddMoreButton(props: AddMoreButtonProps) {
  const { label, disabled = false, onPress } = props;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      disabled={disabled}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Ionicons name="add" size={24} color={SURFACE_DEEP} />
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 40,
    paddingHorizontal: 20,
    backgroundColor: ACCENT,
    borderRadius: 28,
    shadowColor: BLACK,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },
  label: {
    color: SURFACE_DEEP,
    fontSize: 14,
    fontWeight: '500',
  },
});
