import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';
import { DARK_GREY, TURQUOISE } from '@/src/constants/common/colors';

type AddButtonProps = {
  label: string;
  onPress: () => void;
  disabled: boolean;
};

const AddButton = (props: AddButtonProps) => {
  const { label, disabled, onPress } = props;

  return (
    <Pressable
      style={styles.addButton}
      onPress={onPress}
      accessibilityLabel={label}
      disabled={disabled}
    >
      <Ionicons name="add" size={18} color={disabled ? DARK_GREY : TURQUOISE} />
      <Text style={{ color: disabled ? DARK_GREY : TURQUOISE }}>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  addButton: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
});
export default AddButton;
