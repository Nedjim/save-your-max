import { useRouter } from 'expo-router';
import { useForm, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, View } from 'react-native';
import { toast } from 'sonner-native';
import FormErrors from '../../../components/Form/Errors';
import PerformanceControllers from '../CreateForm/Controllers';
import EditFormButton from '@/src/components/Buttons/EditButton';
import { useExercise } from '@/src/hooks/exercises';
import { useUpdatePerformance } from '@/src/hooks/performances';
import { editPerformanceSchema } from '@/src/schemas/performances/edit.schema';
import { Performance } from '@/src/types/performances';
import {
  EditPerformanceFormData,
  EditPerformanceFormValues,
} from '@/src/types/performances/forms';
import { getPerformanceFields } from '@/src/utils/performances/metrics';
import { hasSetMeasurements } from '@/src/utils/performances/sets';
import { zodResolver } from '@hookform/resolvers/zod';
import DeletePerformanceButton from './DeleteButton';

type EditPerformanceFormProps = {
  performance: Performance;
};

export default function EditPerformanceForm(props: EditPerformanceFormProps) {
  const { performance } = props;

  const {
    id: performanceId,
    exerciseId,
    sets,
    date,
    restBetweenSets,
  } = performance;

  const router = useRouter();
  const { t, i18n } = useTranslation();

  const { data: exercise, isLoading } = useExercise(exerciseId);

  const { mutateAsync: updatePerformanceMutation } = useUpdatePerformance(
    exerciseId,
    performanceId,
  );

  const defaultSets = sets.map((set) => ({
    weight: set.weight?.toString() ?? '',
    reps: set.reps?.toString() ?? '',
    duration: set.duration?.toString() ?? '',
    distance: set.distance?.toString() ?? '',
  }));

  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
    formState: { isSubmitting, isDirty },
  } = useForm<EditPerformanceFormValues, unknown, EditPerformanceFormData>({
    resolver: zodResolver(editPerformanceSchema),
    defaultValues: {
      sets: defaultSets,
      date,
      restBetweenSets: restBetweenSets?.toString() ?? '',
    },
  });

  const watchedSets = useWatch({ control, name: 'sets' }) ?? [];

  if (isLoading || !exercise) {
    return null;
  }

  const metrics = [
    ...new Set(
      exercise.metrics.flatMap((metric) => getPerformanceFields(metric)),
    ),
  ];

  const emptySet = Object.fromEntries(metrics.map((metric) => [metric, '']));

  const hasMeasurement = watchedSets.some((set) =>
    metrics.some((metric) => String(set?.[metric] ?? '').trim() !== ''),
  );

  const isSubmitDisabled = !isDirty || !hasMeasurement || isSubmitting;

  const onSubmit = async (data: EditPerformanceFormData) => {
    try {
      clearErrors('root');

      const payload = {
        ...data,
        sets: data.sets.filter(hasSetMeasurements),
        restBetweenSets: data.restBetweenSets ?? null,
      };

      await updatePerformanceMutation(payload);

      toast.success(t('performances.edit_success'));
      router.back();
    } catch (error) {
      if (error instanceof Error) {
        setError('root', {
          type: 'server',
          message: error.message,
        });
      }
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
        <PerformanceControllers
          control={control}
          metrics={metrics}
          exercise={exercise}
          emptySet={emptySet}
          locale={i18n.resolvedLanguage}
        />

        <FormErrors control={control} />
      </ScrollView>

      <EditFormButton
        label={t('actions.update')}
        onPress={() => handleSubmit(onSubmit)()}
        disabled={isSubmitDisabled}
        loading={isSubmitting}
      />
      <DeletePerformanceButton />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 16,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 16,
  },
});
