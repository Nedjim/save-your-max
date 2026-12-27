import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';
import { DARK_GREY, ERROR } from '@/src/constants/common/colors';

type DeleteButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  type?: 'ghost' | 'default';
};

const DeleteButton = (props: DeleteButtonProps) => {
  const { label, onPress, disabled, type = 'default' } = props;

  const isDisabledColor = disabled || type === 'ghost';

  return (
    <Pressable
      style={styles.deleteButton}
      onPress={onPress}
      accessibilityLabel={label}
      disabled={disabled}
    >
      <Ionicons
        name="trash-outline"
        size={18}
        color={isDisabledColor ? DARK_GREY : ERROR}
      />
      <Text style={{ color: isDisabledColor ? DARK_GREY : ERROR }}>
        {label}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  deleteButton: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
});
export default DeleteButton;
