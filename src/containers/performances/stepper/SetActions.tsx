import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import AddButton from '@/src/components/Buttons/AddButton';
import DeleteButton from '@/src/components/Buttons/DeleteButton';

type SetActionsProps = {
  onAdd: () => void;
  onDelete: () => void;
  addDisabled: boolean;
  deleteDisabled: boolean;
};
export default function SetActions(props: SetActionsProps) {
  const { onAdd, onDelete, deleteDisabled, addDisabled } = props;

  const { t } = useTranslation();

  return (
    <View style={styles.setActions}>
      <AddButton
        label={t('performances.add_new_set')}
        onPress={onAdd}
        disabled={addDisabled}
      />
      <View style={styles.separator} />
      <DeleteButton
        label={t('performances.delete_set')}
        onPress={onDelete}
        disabled={deleteDisabled}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  setActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#263746',
    borderRadius: 16,
    backgroundColor: '#111D2A',
  },

  separator: {
    width: 1,
    height: 28,
    backgroundColor: '#263746',
    marginHorizontal: 4,
  },
});
