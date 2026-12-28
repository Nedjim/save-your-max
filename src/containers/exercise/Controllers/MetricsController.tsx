import { Control, Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import Label from '@/src/components/Label';
import Metric from '@/src/components/Metric';
import { LIGHT_GREY } from '@/src/constants/common/colors';
import { METRICS_CONFIG } from '@/src/constants/exercises/theme';
import { METRICS_ORDER } from '@/src/schemas/exercises/create.schema';
import {
  EditExerciseFormData,
  EditExerciseFormValues,
} from '@/src/types/exercises/forms';

type MetricsControllerProps = {
  control: Control<EditExerciseFormValues, unknown, EditExerciseFormData>;
};

export default function MetricsController(props: MetricsControllerProps) {
  const { t } = useTranslation();
  const { control } = props;

  return (
    <Controller
      control={control}
      name="metrics"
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
              const isSelected = value.includes(metric);

              const handleSelect = () => {
                const updatedMetrics = isSelected
                  ? value.filter((item) => item !== metric)
                  : [...value, metric];

                onChange(updatedMetrics);
              };

              return (
                <Metric
                  key={metric}
                  label={label}
                  icon={config.icon}
                  color={config.color}
                  selected={isSelected}
                  onPress={handleSelect}
                />
              );
            })}
          </View>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  controller: {
    display: 'flex',
    gap: 8,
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
});
