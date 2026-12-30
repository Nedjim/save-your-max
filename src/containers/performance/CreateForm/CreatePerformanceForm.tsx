import { useRouter } from 'expo-router';
import { useForm, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button } from 'react-native-paper';
import { toast } from 'sonner-native';
import FormErrors from '../../../components/Form/Errors';
import { DARK_GREY, TURQUOISE, WHITE } from '@/src/constants/common/colors';
import { today } from '@/src/constants/common/date';
import { useCreatePerformance } from '@/src/hooks/performances';
import { editPerformanceSchema } from '@/src/schemas/performances/edit.schema';
import { Exercise } from '@/src/types/exercises';
import {
  EditPerformanceFormData,
  EditPerformanceFormValues,
} from '@/src/types/performances/forms';
import { getPerformanceFields } from '@/src/utils/performances/metrics';
import { hasSetMeasurements } from '@/src/utils/performances/sets';
import { zodResolver } from '@hookform/resolvers/zod';
import PerformanceControllers, { PerformanceMetric } from './Controllers';

type CreatePerformanceFormProps = {
  exercise: Exercise;
};

export default function CreatePerformanceForm(
  props: CreatePerformanceFormProps,
) {
  const router = useRouter();
  const { t, i18n } = useTranslation();
  const { exercise } = props;

  const { id: exerciseId, metrics: exerciseMetrics } = exercise;
  const { mutateAsync: createPerformanceMutation } =
    useCreatePerformance(exerciseId);

  const metrics = [
    ...new Set(
      exerciseMetrics.flatMap((metric) => getPerformanceFields(metric)),
    ),
  ] as PerformanceMetric[];

  const emptySet = Object.fromEntries(
    metrics.map((metric) => [metric, '']),
  ) as EditPerformanceFormValues['sets'][number];

  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
    reset,
    formState: { isSubmitting, isDirty },
  } = useForm<EditPerformanceFormValues, unknown, EditPerformanceFormData>({
    resolver: zodResolver(editPerformanceSchema),
    defaultValues: {
      sets: [{ ...emptySet }],
      date: today.toISOString(),
      restBetweenSets: '',
    },
  });

  const sets = useWatch({ control, name: 'sets' }) ?? [];
  const hasMeasurement = sets.some((set) =>
    metrics.some((metric) => String(set?.[metric] ?? '').trim() !== ''),
  );
  const isSubmitDisabled = !isDirty || !hasMeasurement || isSubmitting;

  const onSubmit = async (data: EditPerformanceFormData) => {
    try {
      clearErrors('root');
      const payload = { ...data, sets: data.sets.filter(hasSetMeasurements) };
      await createPerformanceMutation(payload);
      toast.success(t('performances.create_success'));
      reset();
      router.back();
    } catch (error) {
      if (error instanceof Error)
        setError('root', { type: 'server', message: error.message });
    }
  };

  return (
    <View style={styles.createPerformance}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <PerformanceControllers
          control={control}
          metrics={metrics}
          exerciseTitle={exercise.title}
          emptySet={emptySet}
          locale={i18n.resolvedLanguage}
        />
        <FormErrors control={control} />
      </ScrollView>
      <Button
        mode="contained"
        accessibilityLabel={t('performances.create_button')}
        onPress={() => handleSubmit(onSubmit)()}
        buttonColor={isSubmitDisabled ? DARK_GREY : TURQUOISE}
        labelStyle={{ color: WHITE }}
        disabled={isSubmitDisabled}
        loading={isSubmitting}
        style={styles.submitButton}
      >
        {t('performances.create_button')}
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  createPerformance: { flex: 1, gap: 16 },
  scrollView: { flex: 1 },
  scrollContent: { paddingBottom: 16 },
  submitButton: { borderRadius: 28, marginBottom: 8 },
});
