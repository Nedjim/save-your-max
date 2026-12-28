import { useRouter } from 'expo-router';
import { toast } from 'patine-ui';
import { useForm, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, View } from 'react-native';
import MetricsController from '../Controllers/MetricsController';
import TitleController from '../Controllers/TitleController';
import EditFormButton from '@/src/components/Buttons/EditButton';
import FormErrors from '@/src/components/Form/Errors';
import { useCreateExercise } from '@/src/hooks/exercises';
import { createExerciseSchema } from '@/src/schemas/exercises/create.schema';
import { ApiError } from '@/src/types/common/api';
import {
  EditExerciseFormData,
  EditExerciseFormValues,
} from '@/src/types/exercises/forms';
import { zodResolver } from '@hookform/resolvers/zod';
import MetricsPreview from '../MetricsPreview';

export default function CreateExerciseForm() {
  const router = useRouter();
  const { t } = useTranslation();
  const { mutateAsync: createExerciseMutation } = useCreateExercise();

  const {
    control,
    handleSubmit,
    setError,
    formState: { isValid, isSubmitting },
  } = useForm<EditExerciseFormValues, unknown, EditExerciseFormData>({
    resolver: zodResolver(createExerciseSchema),
    defaultValues: {
      title: '',
      metrics: [],
    },
  });

  const metrics = useWatch({
    control,
    name: 'metrics',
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
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
      >
        <TitleController control={control} />
        <MetricsController control={control} />
        <MetricsPreview metrics={metrics} />
      </ScrollView>
      <EditFormButton
        onPress={() => handleSubmit(onSubmit)()}
        loading={isSubmitting}
        disabled={!isValid || isSubmitting}
        label={t('exercises.create_button')}
      />
      <View style={styles.errors}>
        <FormErrors control={control} />
      </View>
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
    display: 'flex',
    gap: 32,
  },
  errors: {
    marginTop: 16,
  },
});
