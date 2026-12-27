import { useTranslation } from 'react-i18next';
import { Modal, StyleSheet, Text, View } from 'react-native';
import { toast } from 'sonner-native';
import { WHITE } from '@/src/constants/common/colors';
import ModalContent from '@/src/containers/modal/ModalContent';
import { useDeletePerformance } from '@/src/hooks/performances';

type DeletePerformanceModalProps = {
  exerciseId: string;
  performanceId: string;
  closeModal: () => void;
  onDeleted: () => void;
};

function DeletePerformanceModal(props: DeletePerformanceModalProps) {
  const { exerciseId, performanceId, closeModal, onDeleted } = props;

  const { mutateAsync: deletePerformanceMutation, isPending } =
    useDeletePerformance(exerciseId, performanceId);

  const { t } = useTranslation();

  const handleDelete = async () => {
    try {
      await deletePerformanceMutation();
      onDeleted();
      toast.success(t('performances.success_deleted'));
    } catch {
      toast.error(t('errors.default'));
    }
  };

  return (
    <Modal animationType="slide" transparent onRequestClose={closeModal}>
      <ModalContent
        onClose={closeModal}
        onSubmit={handleDelete}
        submitButtonLabel={t('actions.delete')}
        title={t('performances.delete_modale_title')}
        isPending={isPending}
        type="error"
      >
        <View style={styles.main}>
          <Text style={styles.text}>{t('performances.delete_message')}</Text>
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

export default DeletePerformanceModal;
