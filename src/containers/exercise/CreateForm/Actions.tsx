import { Control, UseFormTrigger, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import EditFormButton from '@/src/components/Buttons/EditButton';
import { ACCENT } from '@/src/constants/common/colors';
import {
  CreateExerciseStep,
  EditExerciseFormData,
  EditExerciseFormValues,
} from '@/src/types/exercises/forms';

type CreateFormActionsProps = {
  step: number;
  loading: boolean;
  control: Control<EditExerciseFormValues, unknown, EditExerciseFormData>;
  trigger: UseFormTrigger<EditExerciseFormValues>;
  setStep: (step: CreateExerciseStep) => void;
  onSubmit: () => void;
};

export default function CreateFormActions(props: CreateFormActionsProps) {
  const { t } = useTranslation();
  const { step, loading, control, trigger, setStep, onSubmit } = props;

  const title = useWatch({ control, name: 'title' });
  const metrics = useWatch({ control, name: 'metrics' });
  const isTitleValid = title.trim().length > 0 && title.trim().length <= 50;
  const isCreateValid = isTitleValid && metrics.length > 0;

  const handleNext = async () => {
    const isValid = await trigger('title');

    if (isValid) {
      setStep(2);
    }
  };

  const handleBack = () => {
    setStep(1);
  };

  return (
    <View style={styles.footer}>
      {step === 1 ? (
        <EditFormButton
          onPress={handleNext}
          loading={loading}
          disabled={!isTitleValid}
          label={t('actions.next')}
        />
      ) : (
        <>
          <Pressable onPress={handleBack} style={styles.backButton}>
            <Text style={styles.backButtonText}>← {t('actions.back')}</Text>
          </Pressable>

          <EditFormButton
            onPress={onSubmit}
            loading={loading}
            disabled={!isCreateValid}
            label={t('exercises.create_button')}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    gap: 12,
    paddingTop: 16,
  },
  backButton: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  backButtonText: {
    color: ACCENT,
    fontWeight: '600',
  },
});
