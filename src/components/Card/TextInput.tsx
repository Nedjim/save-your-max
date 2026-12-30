import { RefCallBack } from 'react-hook-form';
import { KeyboardTypeOptions, StyleSheet, TextInput } from 'react-native';
import {
  CARD_SECONDARY,
  DEEP_TEAL,
  TEXT_MUTED,
  WHITE,
} from '@/src/constants/common/colors';

type CardTextInputProps = {
  accessibilityLabel: string;
  placeholder: string;
  value: string;
  keyboardType: KeyboardTypeOptions;
  ref: RefCallBack;
  onChange: () => void;
  onBlur: () => void;
};

const CardTextInput = (props: CardTextInputProps) => {
  const {
    accessibilityLabel,
    value,
    placeholder,
    keyboardType,
    ref,
    onChange,
    onBlur,
  } = props;

  return (
    <TextInput
      ref={ref}
      value={value}
      onChangeText={onChange}
      onBlur={onBlur}
      placeholder={placeholder}
      placeholderTextColor={TEXT_MUTED}
      keyboardType={keyboardType}
      accessibilityLabel={accessibilityLabel}
      style={styles.textInput}
    />
  );
};

const styles = StyleSheet.create({
  textInput: {
    fontSize: 14,
    height: 32,
    width: 100,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 8,
    textAlign: 'center',
    color: WHITE,
    borderColor: CARD_SECONDARY,
    backgroundColor: DEEP_TEAL,
    fontVariant: ['tabular-nums'],
  },
});

export default CardTextInput;
