import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable } from 'react-native';
import CardIcon from '@/src/components/Card/Icon';
import { TURQUOISE } from '@/src/constants/common/colors';

export default function EditExerciseButton() {
  const { t } = useTranslation();
  const router = useRouter();

  const { id } = useLocalSearchParams<{
    id: string;
    performanceId: string;
  }>();

  const handleEditExercise = () => {
    router.push({
      pathname: '/exercises/[id]/edit',
      params: { id },
    });
  };

  return (
    <Pressable
      onPress={handleEditExercise}
      accessibilityRole="button"
      accessibilityLabel={t('performances.edit')}
    >
      <CardIcon icon="pencil" color={TURQUOISE} />
    </Pressable>
  );
}
