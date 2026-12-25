import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import DeletePerformanceModal from '../../modals/DeleteModal';
import DeleteButton from '@/src/components/Buttons/DeleteButton';

export default function DeletePerformanceButton() {
  const { t } = useTranslation();
  const router = useRouter();
  const [deletePerformance, setDeletePerformance] = useState(false);

  const { id: exerciseId, performanceId } = useLocalSearchParams<{
    id: string;
    performanceId: string;
  }>();

  return (
    <>
      <DeleteButton
        label={t('performances.delete_title')}
        onPress={() => setDeletePerformance(true)}
        type="ghost"
      />
      {deletePerformance && (
        <DeletePerformanceModal
          performanceId={performanceId}
          exerciseId={exerciseId}
          closeModal={() => setDeletePerformance(false)}
          onDeleted={() => {
            setDeletePerformance(false);
            router.replace({
              pathname: '/exercises/[id]',
              params: {
                id: exerciseId,
              },
            });
          }}
        />
      )}
    </>
  );
}
