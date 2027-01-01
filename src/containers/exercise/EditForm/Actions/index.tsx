import { Control, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import EditFormButton from '@/src/components/Buttons/EditButton';
import { Exercise } from '@/src/types/exercises';
import {
  EditExerciseFormData,
  EditExerciseFormValues,
} from '@/src/types/exercises/forms';
import DeleteExerciseButton from './DeleteButton';

type ExerciseEditFormActionsProps = {
  control: Control<EditExerciseFormValues, unknown, EditExerciseFormData>;
  exercise: Exercise;
  loading: boolean;
  onSubmit: () => void;
};

export default function ExerciseEditFormActions(
  props: ExerciseEditFormActionsProps,
) {
  const { control, loading, exercise, onSubmit } = props;
  const { t } = useTranslation();
  const title = useWatch({ control, name: 'title' });
  const metrics = useWatch({ control, name: 'metrics' });
  const { id, title: exerciseTitle } = exercise;
  const isTitleValid = title.trim().length > 0 && title.trim().length <= 50;
  const isCreateValid = isTitleValid && metrics.length > 0;

  return (
    <View style={styles.actions}>
      <EditFormButton
        onPress={onSubmit}
        loading={loading}
        disabled={!isCreateValid}
        label={t('actions.edit')}
      />
      <DeleteExerciseButton exerciseId={id} exerciseTitle={exerciseTitle} />
    </View>
  );
}

const styles = StyleSheet.create({
  actions: {
    gap: 16,
  },
});
