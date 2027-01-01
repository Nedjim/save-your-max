import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import DeleteExerciseModal from '../../../DeleteModal';
import DeleteButton from '@/src/components/Buttons/DeleteButton';

type DeleteExerciseButtonProps = {
  exerciseId: string;
  exerciseTitle: string;
};

export default function DeleteExerciseButton(props: DeleteExerciseButtonProps) {
  const { exerciseId, exerciseTitle } = props;
  const router = useRouter();
  const { t } = useTranslation();
  const [deleteExercise, setDeleteExercise] = useState(false);

  const handleDelete = () => {
    setDeleteExercise(false);

    router.replace({
      pathname: '/exercises',
    });
  };

  return (
    <>
      <DeleteButton
        label={t('actions.delete')}
        onPress={() => setDeleteExercise(true)}
        type="ghost"
      />
      {deleteExercise && (
        <DeleteExerciseModal
          id={exerciseId}
          title={exerciseTitle}
          onDelete={handleDelete}
          onClose={() => setDeleteExercise(false)}
        />
      )}
    </>
  );
}
