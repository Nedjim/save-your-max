import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet } from 'react-native';
import { ACCENT, CARD_SECONDARY } from '@/src/constants/common/colors';

export default function EditSetsButton() {
  const { t } = useTranslation();
  const router = useRouter();

  const { id: exerciseId, performanceId } = useLocalSearchParams<{
    id: string;
    performanceId: string;
  }>();

  const handleEdit = () => {
    router.push({
      pathname: '/exercises/[id]/performances/[performanceId]/edit',
      params: { id: exerciseId, performanceId },
    });
  };

  return (
    <Pressable
      onPress={handleEdit}
      style={({ pressed }) => [
        styles.editButton,
        pressed && styles.editButtonPressed,
      ]}
      hitSlop={6}
      accessibilityRole="button"
      accessibilityLabel={t('performances.edit')}
    >
      <Ionicons name="pencil" size={22} color={ACCENT} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  editButton: {
    width: 36,
    height: 36,
    borderRadius: 6,
    backgroundColor: CARD_SECONDARY,
    alignItems: 'center',
    justifyContent: 'center',
  },

  editButtonPressed: {
    opacity: 0.6,
    transform: [{ scale: 0.95 }],
  },
});
