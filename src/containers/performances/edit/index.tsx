import { useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import { Button } from 'react-native-paper';
import { toast } from 'sonner-native';
import FormErrors from '../../../components/Form/Errors';
import { DARK_GREY, TURQUOISE, WHITE } from '@/src/constants/colors';
import { useUpdatePerformance } from '@/src/hooks/performances';
import { editPerformanceSchema } from '@/src/schemas/performances/edit.schema';
import {
  EditPerformanceFormData,
  EditPerformanceFormValues,
  GetPerformance,
} from '@/src/types';
import {
  getPerformanceFields,
  hasSetMeasurements,
} from '@/src/utils/performances';
import { zodResolver } from '@hookform/resolvers/zod';
import Controllers from '../controllers';

type EditPerformanceProps = {
  performance: GetPerformance;
};

function EditPerformance(props: EditPerformanceProps) {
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

  const { prCalculations } = exercise;

  const metrics = prCalculations.flatMap((metric) =>
    getPerformanceFields(metric),
  );

  const defaultValues: EditPerformanceFormValues = {
    sets: sets.map((set) =>
      Object.fromEntries(
        metrics.map((metric) => [metric, set[metric]?.toString() ?? '']),
      ),
    ),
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
      <Controllers control={control} metrics={metrics} />
      <FormErrors control={control} />

      <Button
        accessibilityLabel={t('actions.update')}
        onPress={() => handleSubmit(onSubmit)()}
        style={{
          backgroundColor: isSubmitDisabled ? DARK_GREY : TURQUOISE,
        }}
        labelStyle={{ color: WHITE }}
        disabled={isSubmitDisabled}
        loading={isSubmitting}
      >
        {t('actions.update')}
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  editPerformance: {
    display: 'flex',
    gap: 24,
  },
  submitButton: {
    backgroundColor: TURQUOISE,
    marginTop: 16,
  },
});

export default EditPerformance;
