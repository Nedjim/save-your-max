import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet } from 'react-native';
import { SURFACE_MUTED, TEXT_MUTED } from '@/src/constants/common/colors';

type ClearButtonPropsType = {
  onPress: () => void;
};

export default function ClearButton(props: ClearButtonPropsType) {
  const { onPress } = props;
  const { t } = useTranslation();

  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={t('filters.clear_search')}
      style={styles.clearButton}
    >
      <Ionicons name="close" size={16} color={TEXT_MUTED} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  clearButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: SURFACE_MUTED,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
