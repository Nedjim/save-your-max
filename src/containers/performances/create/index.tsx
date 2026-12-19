import { useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import { Button } from 'react-native-paper';
import { toast } from 'sonner-native';
import FormErrors from '../../../components/Form/Errors';
import { DARK_GREY, TURQUOISE, WHITE } from '@/src/constants/colors';
import { useCreatePerformance } from '@/src/hooks/performances';
import { editPerformanceSchema } from '@/src/schemas/performances/edit.schema';
import {
  EditPerformanceFormData,
  EditPerformanceFormValues,
  Exercise,
} from '@/src/types';
import { today } from '@/src/utils/date';
import {
  getPerformanceFields,
  hasSetMeasurements,
} from '@/src/utils/performances';
import { zodResolver } from '@hookform/resolvers/zod';
import Controllers from '../controllers';

type CreatePerformanceProps = {
  exercise: Exercise;
};

function CreatePerformance(props: CreatePerformanceProps) {
  const { exercise } = props;

  const router = useRouter();
  const { t } = useTranslation();
  const { id: exerciseId, prCalculations } = exercise;

  const { mutateAsync: createPerformanceMutation } =
    useCreatePerformance(exerciseId);

  const metrics = prCalculations
    .map((metric) => getPerformanceFields(metric))
    .flat();

  const defaultMetrics = Object.fromEntries(
    metrics.map((metric) => [metric, '']),
  );

  const defaultSet = { ...defaultMetrics };

  const {
    control,
    handleSubmit,
    setError,
    reset,
    formState: { isSubmitting, isDirty },
  } = useForm<EditPerformanceFormValues, unknown, EditPerformanceFormData>({
    resolver: zodResolver(editPerformanceSchema),
    defaultValues: {
      sets: [{ ...defaultSet }],
      date: today.toISOString(),
    },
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
      <Controllers
        control={control}
        metrics={metrics}
        defaultSet={defaultSet}
      />
      <FormErrors control={control} />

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
    display: 'flex',
    gap: 24,
  },
  submitButton: {
    backgroundColor: TURQUOISE,
    marginTop: 16,
  },
});

export default CreatePerformance;
