import { useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, View } from 'react-native';
import { toast } from 'sonner-native';
import FormErrors from '../../../components/Form/Errors';
import EditFormButton from '@/src/components/Buttons/EditButton';
import { TURQUOISE } from '@/src/constants/common/colors';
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
import PerformanceControllers from '../Controllers';
import DeletePerformanceButton from './DeleteButton';

type EditPerformanceFormProps = {
  performance: Performance;
};

export default function EditPerformanceForm(props: EditPerformanceFormProps) {
  const { performance } = props;
  const {
    id: performanceId,
    sets,
    exercise,
    date,
    exerciseId,
    restBetweenSets,
  } = performance;

  const router = useRouter();
  const { t } = useTranslation();

  const { mutateAsync: updatePerformanceMutation } = useUpdatePerformance(
    exerciseId,
    performanceId,
  );

  const exerciseMetrics = exercise.metrics;

  const metrics = exerciseMetrics.flatMap((metric) =>
    getPerformanceFields(metric),
  );

  const defaultSets = sets.map((set) => ({
    weight: set.weight?.toString() ?? '',
    reps: set.reps?.toString() ?? '',
    duration: set.duration?.toString() ?? '',
    distance: set.distance?.toString() ?? '',
  }));

  const defaultValues: EditPerformanceFormValues = {
    sets: defaultSets,
    restBetweenSets: restBetweenSets?.toString() ?? '',
    date,
  };

  const {
    control,
    handleSubmit,
    reset,
    setError,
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
        restBetweenSets: data.restBetweenSets ?? null,
      };

      await updatePerformanceMutation(payload);
      toast.success(t('performances.edit_success'));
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
    <View style={styles.editPerformance}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <PerformanceControllers control={control} metrics={metrics} />
        <FormErrors control={control} />
      </ScrollView>
      <EditFormButton
        onPress={() => handleSubmit(onSubmit)()}
        loading={isSubmitting}
        disabled={isSubmitDisabled}
        label={t('actions.update')}
      />
      <DeletePerformanceButton />
    </View>
  );
}

const styles = StyleSheet.create({
  editPerformance: {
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
