import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable } from 'react-native';
import CardIcon from '@/src/components/Card/Icon';
import { ACCENT, BACKGROUND_OPACITY } from '@/src/constants/common/colors';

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
      accessibilityRole="button"
      accessibilityLabel={t('performances.edit')}
    >
      <CardIcon
        icon="pencil"
        color={ACCENT}
        backgroundColor={BACKGROUND_OPACITY}
      />
    </Pressable>
  );
}
