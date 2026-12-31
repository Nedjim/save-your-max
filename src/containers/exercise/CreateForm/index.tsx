import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, View } from 'react-native';
import { toast } from 'sonner-native';
import MetricsController from '../Controllers/MetricsController';
import TitleController from '../Controllers/TitleController';
import FormErrors from '@/src/components/Form/Errors';
import { useCreateExercise } from '@/src/hooks/exercises';
import { createExerciseSchema } from '@/src/schemas/exercises/create.schema';
import { ApiError } from '@/src/types/common/api';
import {
  CreateExerciseStep,
  EditExerciseFormData,
  EditExerciseFormValues,
} from '@/src/types/exercises/forms';
import { zodResolver } from '@hookform/resolvers/zod';
import MetricsPreview from '../MetricsPreview';
import ExercisesStepper from '../Stepper';
import CreateFormActions from './Actions';

export default function CreateExerciseForm() {
  const router = useRouter();
  const { t } = useTranslation();
  const [step, setStep] = useState<CreateExerciseStep>(1);

  const { mutateAsync: createExerciseMutation } = useCreateExercise();

  const {
    control,
    handleSubmit,
    trigger,
    setError,
    formState: { isSubmitting },
  } = useForm<EditExerciseFormValues, unknown, EditExerciseFormData>({
    resolver: zodResolver(createExerciseSchema),
    defaultValues: {
      title: '',
      metrics: [],
    },
    shouldUnregister: false,
    mode: 'onChange',
  });

  const onSubmit = async (data: EditExerciseFormData) => {
    try {
      await createExerciseMutation({ ...data });

      toast.success(t('exercises.create_success', { title: data.title }));

      router.back();
    } catch (error) {
      const errorData = error as ApiError;

      setError('root', {
        type: 'server',
        message: errorData.message,
      });
    }
  };

  return (
    <View style={styles.form}>
      <ExercisesStepper step={step} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {step === 1 && <TitleController control={control} />}

        {step === 2 && (
          <>
            <MetricsController control={control} />
            <MetricsPreview control={control} />
          </>
        )}

        <FormErrors control={control} />
      </ScrollView>

      <CreateFormActions
        control={control}
        step={step}
        loading={isSubmitting}
        trigger={trigger}
        setStep={setStep}
        onSubmit={() => handleSubmit(onSubmit)()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    gap: 32,
    paddingBottom: 24,
  },
});
