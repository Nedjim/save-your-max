import { useTranslation } from 'react-i18next';
import { Modal, StyleSheet, Text, View } from 'react-native';
import { toast } from 'sonner-native';
import { WHITE } from '@/src/constants/common/colors';
import ModalContent from '@/src/containers/modal/ModalContent';
import { useDeleteExercises } from '@/src/hooks/exercises';
import { Exercise } from '@/src/types/exercises';

type ExerciseModalProps = {
  exercise: Exercise;
  onClose: () => void;
  onDelete: () => void;
};

function DeleteExerciseModal(props: ExerciseModalProps) {
  const { exercise, onDelete, onClose } = props;
  const { mutateAsync: deleteExerciseMutation, isPending } =
    useDeleteExercises();
  const { t } = useTranslation();
  const { id, title } = exercise;

  const handleDelete = async () => {
    try {
      await deleteExerciseMutation(id);
      onDelete();
      toast.success(t('exercises.delete_success', { title }));
    } catch {
      toast.error(t('errors.default'));
    }
  };

  return (
    <Modal animationType="slide" transparent={true} onRequestClose={onClose}>
      <ModalContent
        onClose={onClose}
        onSubmit={handleDelete}
        submitButtonLabel={t('actions.delete')}
        title={t('exercises.delete_title')}
        isPending={isPending}
        type="error"
      >
        <View style={styles.main}>
          <Text style={styles.text}>{t('exercises.delete_message')}</Text>
          <Text style={styles.text}>{t('modal.delete_warning')}</Text>
        </View>
      </ModalContent>
    </Modal>
  );
}

const styles = StyleSheet.create({
  main: {
    gap: 16,
  },
  text: {
    color: WHITE,
  },
});

export default DeleteExerciseModal;
