import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import {
  DARK_GREY,
  SURFACE_DEEP,
  TURQUOISE,
} from '@/src/constants/common/colors';

type EditButtonProps = {
  loading: boolean;
  onEdit: () => void;
  editDisabled: boolean;
};

export default function EditPerformanceButton(props: EditButtonProps) {
  const { loading, onEdit, editDisabled } = props;
  const { t } = useTranslation();

  return (
    <Button
      accessibilityLabel={t('actions.update')}
      onPress={onEdit}
      style={{
        backgroundColor: editDisabled ? DARK_GREY : TURQUOISE,
      }}
      labelStyle={styles.editLabel}
      disabled={editDisabled}
      loading={loading}
    >
      {t('actions.update')}
    </Button>
  );
}

const styles = StyleSheet.create({
  editLabel: { color: SURFACE_DEEP },
});
