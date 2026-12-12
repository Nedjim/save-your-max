import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';
import { TURQUOISE } from '@/src/constants/colors';

type AddButtonProps = {
  label: string;
  onPress: () => void;
};

const AddButton = (props: AddButtonProps) => {
  const { label, onPress } = props;

  return (
    <Pressable
      style={styles.addButton}
      onPress={onPress}
      accessibilityLabel={label}
    >
      <Ionicons name="add" size={18} color={TURQUOISE} />
      <Text style={styles.textColor}>{label}</Text>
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
  textColor: {
    color: TURQUOISE,
  },
});
export default AddButton;
