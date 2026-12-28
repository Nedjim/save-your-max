import { StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import {
  DARK_GREY,
  SURFACE_DEEP,
  TURQUOISE,
} from '@/src/constants/common/colors';

type EditFormButtonProps = {
  loading: boolean;
  onPress: () => void;
  disabled: boolean;
  label: string;
};

export default function EditFormButton(props: EditFormButtonProps) {
  const { loading, onPress, disabled, label } = props;

  return (
    <Button
      accessibilityLabel={label}
      onPress={onPress}
      style={{
        backgroundColor: disabled ? DARK_GREY : TURQUOISE,
      }}
      labelStyle={styles.label}
      disabled={disabled}
      loading={loading}
    >
      {label}
    </Button>
  );
}

const styles = StyleSheet.create({
  label: { color: SURFACE_DEEP },
});
