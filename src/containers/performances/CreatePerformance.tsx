import { useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import { Button } from 'react-native-paper';
import { toast } from 'sonner-native';
import FormErrors from '../../components/Form/Errors';
import FieldsController from './Modals/FieldsController';
import { TURQUOISE, WHITE } from '@/src/constants/colors';
import { useCreatePerformance } from '@/src/hooks/performances';
import { editPerformanceSchema } from '@/src/schemas/performances/edit.schema';
import {
  EditPerformanceFormData,
  EditPerformanceFormValues,
  EditPerformanceZodValues,
  Exercise,
} from '@/src/types';
import { today } from '@/src/utils/date';
import { getPerformanceFields } from '@/src/utils/performances';
import { zodResolver } from '@hookform/resolvers/zod';

type CreatePerformanceProps = {
  exercise: Exercise;
};

function CreatePerformance(props: CreatePerformanceProps) {
  const { exercise } = props;

  const { t } = useTranslation();
  const router = useRouter();
  const { id: exerciseId, prCalculations } = exercise;

  const { mutateAsync: createPerformanceMutation } =
    useCreatePerformance(exerciseId);

  const metrics = getPerformanceFields(prCalculations[0]);

  const defaultMetrics = Object.fromEntries(
    metrics.map((metric) => [metric, '']),
  );

  const {
    control,
    handleSubmit,
    setError,
    reset,
    formState: { isValid, isSubmitting },
  } = useForm<EditPerformanceFormValues, unknown, EditPerformanceFormData>({
    resolver: zodResolver(editPerformanceSchema),
    defaultValues: {
      ...defaultMetrics,
      date: today.toISOString(),
    },
  });

  const onSubmit = async (data: EditPerformanceZodValues) => {
    try {
      const { weight, reps, date } = data;

      const payload = {
        weight: Number(weight),
        reps: Number(reps),
        date,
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
      <FieldsController control={control} metrics={metrics} />
      <Button
        accessibilityLabel={t('performances.create_button')}
        onPress={() => handleSubmit(onSubmit)()}
        style={styles.submitButton}
        labelStyle={{ color: WHITE }}
        disabled={!isValid || isSubmitting}
        loading={isSubmitting}
      >
        {t('performances.create_button')}
      </Button>
      <FormErrors control={control} />
    </View>
  );
}

const styles = StyleSheet.create({
  createPerformance: {
    display: 'flex',
    gap: 24,
  },
  submitButton: {
    backgroundColor: TURQUOISE,
    marginTop: 16,
  },
});

export default CreatePerformance;
