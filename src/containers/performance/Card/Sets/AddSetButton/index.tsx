import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text } from 'react-native';
import { TEXT_MUTED, TURQUOISE } from '@/src/constants/common/colors';

type AddSetButtonProps = {
  disabled: boolean;
  onPress: () => void;
};

export default function AddSetButton(props: AddSetButtonProps) {
  const { t } = useTranslation();

  const { disabled, onPress } = props;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={styles.button}
    >
      <Ionicons
        name="add-circle-outline"
        size={20}
        color={disabled ? TEXT_MUTED : TURQUOISE}
      />
      <Text style={[styles.text, disabled && styles.disabled]}>
        {t('performances.add_new_set')}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  text: {
    color: TURQUOISE,
    fontSize: 14,
    fontWeight: '600',
  },
  disabled: {
    color: TEXT_MUTED,
  },
});
