import { AntDesign } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';
import { toast } from 'sonner-native';
import * as z from 'zod';
import Input from '../../../components/Input';
import FormErrors from '@/src/components/Form/Errors';
import Label from '@/src/components/Label';
import Metric from '@/src/components/Metric';
import { LIGHT_GREY, TURQUOISE, WHITE } from '@/src/constants/common/colors';
import { useCreateExercise } from '@/src/hooks/exercises';
import { createExerciseSchema } from '@/src/schemas/exercises/create.schema';
import { ApiError } from '@/src/types/common/api';
import { PRCalculation } from '@/src/types/exercises';
import { zodResolver } from '@hookform/resolvers/zod';

const METRICS: {
  value: PRCalculation;
  label: string;
  icon: React.ComponentProps<typeof AntDesign>['name'];
}[] = [
  { value: 'CHARGE', label: 'Charge', icon: 'dashboard' },
  { value: 'DURATION', label: 'Durée', icon: 'clock-circle' },
  { value: 'DISTANCE', label: 'Distance', icon: 'environment' },
];

type CreateExerciseFormValues = z.infer<typeof createExerciseSchema>;

export default function CreateExerciseForm() {
  const router = useRouter();
  const { t } = useTranslation();
  const { mutateAsync: createExerciseMutation } = useCreateExercise();

  const {
    control,
    handleSubmit,
    setError,
    formState: { isValid, isSubmitting },
  } = useForm({
    resolver: zodResolver(createExerciseSchema),
    defaultValues: {
      title: '',
      prCalculations: [],
    },
  });

  const onSubmit = async (data: CreateExerciseFormValues) => {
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
      <View style={styles.controller}>
        <Label
          label={t('exercises.create_title_label')}
          nativeId="create-exercise-title"
        />
        <Controller
          control={control}
          name="title"
          render={({ field: { value, onChange } }) => (
            <Input
              id="create-exercise-title"
              placeholder={t('exercises.create_title_placeholder')}
              value={value}
              onChange={onChange}
              textContentType="none"
            />
          )}
        />
      </View>

      <Controller
        control={control}
        name="prCalculations"
        render={({ field: { value, onChange } }) => (
          <View style={styles.controller}>
            <Label
              label={t('exercises.create_metrics_label')}
              nativeId="exercise-metrics"
            />

            <Text style={styles.description}>
              {t('exercises.create_metrics_description')}
            </Text>

            <View style={styles.metrics}>
              {METRICS.map(({ value: metricValue, label, icon }) => (
                <Metric
                  key={metricValue}
                  label={label}
                  icon={icon}
                  selected={value.includes(metricValue)}
                  onPress={() => {
                    const updatedMetrics = value.includes(metricValue)
                      ? value.filter((metric) => metric !== metricValue)
                      : [...value, metricValue];

                    onChange(updatedMetrics);
                  }}
                />
              ))}
            </View>
          </View>
        )}
      />
      <Button
        accessibilityLabel={t('exercises.create_button')}
        onPress={() => handleSubmit(onSubmit)()}
        style={{
          backgroundColor: TURQUOISE,
        }}
        labelStyle={{ color: WHITE }}
        disabled={!isValid || isSubmitting}
        loading={isSubmitting}
      >
        {t('exercises.create_button')}
      </Button>
      <View style={styles.errors}>
        <FormErrors control={control} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    display: 'flex',
    gap: 32,
  },
  controller: {
    display: 'flex',
    gap: 8,
  },
  label: {
    color: WHITE,
    fontWeight: 'bold',
  },
  description: {
    color: LIGHT_GREY,
  },
  metrics: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 16,
    gap: 8,
  },
  errors: {
    marginTop: 16,
  },
});
