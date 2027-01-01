import { useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { toast } from 'sonner-native';
import MetricsController from '../Controllers/MetricsController';
import TitleController from '../Controllers/TitleController';
import { CARD_ENTERING } from '@/src/constants/common/screen';
import { useUpdateExercise } from '@/src/hooks/exercises';
import { editExerciseSchema } from '@/src/schemas/exercises/create.schema';
import { ApiError } from '@/src/types/common/api';
import { Exercise } from '@/src/types/exercises';
import {
  EditExerciseFormData,
  EditExerciseFormValues,
} from '@/src/types/exercises/forms';
import { zodResolver } from '@hookform/resolvers/zod';
import ExerciseCard from '../Card';
import ExerciseMetricsPreview from '../MetricsPreview';
import ExerciseEditFormActions from './Actions';

type EditExerciseFormProps = {
  exercise: Exercise;
};

export default function EditExerciseForm(props: EditExerciseFormProps) {
  const { t } = useTranslation();
  const router = useRouter();

  const { exercise } = props;
  const { id: exerciseId, title, metrics } = exercise;

  const { mutateAsync: updateExerciseMutation } = useUpdateExercise(exerciseId);

  const defaultValues = {
    title,
    metrics,
  };

  const {
    control,
    handleSubmit,
    setError,
    formState: { isSubmitting },
  } = useForm<EditExerciseFormValues, unknown, EditExerciseFormData>({
    resolver: zodResolver(editExerciseSchema),
    defaultValues,
    shouldUnregister: false,
    mode: 'onChange',
  });

  const onSubmit = async (data: EditExerciseFormData) => {
    try {
      await updateExerciseMutation({ ...data });

      toast.success(t('exercises.edit_success', { title: data.title }));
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
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View entering={CARD_ENTERING} style={styles.container}>
          <ExerciseCard exercise={exercise} />
          <TitleController control={control} />
          <MetricsController control={control} />
          <ExerciseMetricsPreview control={control} />
        </Animated.View>
      </ScrollView>
      <ExerciseEditFormActions
        control={control}
        loading={isSubmitting}
        exercise={exercise}
        onSubmit={() => handleSubmit(onSubmit)()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 24,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 16,
  },

  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
});
