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
import { METRICS_CONFIG } from '@/src/constants/exercises/metric-theme';
import { useCreateExercise } from '@/src/hooks/exercises';
import {
  createExerciseSchema,
  METRICS_ORDER,
} from '@/src/schemas/exercises/create.schema';
import { ApiError } from '@/src/types/common/api';
import { zodResolver } from '@hookform/resolvers/zod';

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
              {METRICS_ORDER.map((metric) => {
                const config = METRICS_CONFIG[metric];
                const label = t(`metrics.${metric.toLowerCase()}`);

                const handleSelect = () => {
                  const updatedMetrics = value.includes(metric)
                    ? value.filter((metric) => metric !== metric)
                    : [...value, metric];

                  onChange(updatedMetrics);
                };

                return (
                  <Metric
                    key={metric}
                    label={label}
                    icon={config.icon}
                    color={config.color}
                    selected={value.includes(metric)}
                    onPress={handleSelect}
                  />
                );
              })}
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
