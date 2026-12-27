import { useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';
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
import PerformanceControllers from '../Controllers';

type CreatePerformanceFormProps = {
  exercise: Exercise;
};

export default function CreatePerformanceForm(
  props: CreatePerformanceFormProps,
) {
  const router = useRouter();
  const { t } = useTranslation();

  const { exercise } = props;
  const { id: exerciseId, metrics: exerciseMetrics } = exercise;

  const { mutateAsync: createPerformanceMutation } =
    useCreatePerformance(exerciseId);

  const metrics = exerciseMetrics
    .map((metric) => getPerformanceFields(metric))
    .flat();

  const defaultSets = Object.fromEntries(metrics.map((metric) => [metric, '']));

  const defaultValues = {
    sets: [{ ...defaultSets }],
    date: today.toISOString(),
    restBetweenSets: '',
  };

  const {
    control,
    handleSubmit,
    setError,
    reset,
    formState: { isSubmitting, isDirty },
  } = useForm<EditPerformanceFormValues, unknown, EditPerformanceFormData>({
    resolver: zodResolver(editPerformanceSchema),
    defaultValues,
  });

  const isSubmitDisabled = !isDirty || isSubmitting;

  const onSubmit = async (data: EditPerformanceFormData) => {
    try {
      const payload = {
        ...data,
        sets: data.sets.filter(hasSetMeasurements),
      };

      await createPerformanceMutation(payload);
      toast.success(t('performances.create_success'));
      router.back();
      reset();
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
    <View style={styles.createPerformance}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <PerformanceControllers control={control} metrics={metrics} />
        <FormErrors control={control} />
      </ScrollView>
      <Button
        accessibilityLabel={t('performances.create_button')}
        onPress={() => handleSubmit(onSubmit)()}
        style={{
          backgroundColor: isSubmitDisabled ? DARK_GREY : TURQUOISE,
        }}
        labelStyle={{ color: WHITE }}
        disabled={isSubmitDisabled}
        loading={isSubmitting}
      >
        {t('performances.create_button')}
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  createPerformance: {
    flex: 1,
    display: 'flex',
    gap: 24,
  },
  scrollView: {
    flex: 1,
  },
  submitButton: {
    backgroundColor: TURQUOISE,
    marginTop: 16,
  },
});
