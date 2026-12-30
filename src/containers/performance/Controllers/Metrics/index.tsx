import { Ionicons } from '@expo/vector-icons';
import { Control, Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import { DurationInput } from '../../Card/Duration/DurationInput';
import CardTextInput from '@/src/components/Card/TextInput';
import DefaultText from '@/src/components/DefaultText';
import { TURQUOISE } from '@/src/constants/common/colors';
import { METRICS_CONFIG } from '@/src/constants/exercises/theme';
import { METRIC_NAME_BY_FIELD } from '@/src/constants/performances/metrics';
import { METRICS_ORDER } from '@/src/schemas/exercises/create.schema';
import {
  EditPerformanceFormData,
  EditPerformanceFormValues,
  PerformanceMetric,
} from '@/src/types/performances/forms';
import { toNumber } from '@/src/utils/common/form';
import DurationPanelController from '../DurationPanel';

type MetricsCardProps = {
  metrics: PerformanceMetric[];
  index: number;
  durationExpanded: boolean;
  onToggleDuration: () => void;
  control: Control<EditPerformanceFormValues, unknown, EditPerformanceFormData>;
};

export default function MetricsCardControllers(props: MetricsCardProps) {
  const { t } = useTranslation();
  const { metrics, index, control, durationExpanded, onToggleDuration } = props;

  const sortedMetrics = [...metrics].sort(
    (a, b) =>
      METRICS_ORDER.indexOf(METRIC_NAME_BY_FIELD[a]) -
      METRICS_ORDER.indexOf(METRIC_NAME_BY_FIELD[b]),
  );

  return (
    <>
      <View style={styles.controllers}>
        {sortedMetrics.map((metric) => {
          const configKey = METRIC_NAME_BY_FIELD[metric];
          const config = METRICS_CONFIG[configKey];
          const { translateKey, keyboardType } = config;

          const label = t(translateKey);
          const placeholder = t(`performances.card_set_${metric}_placeholder`);

          return (
            <View key={metric} style={[styles.metric]}>
              <Ionicons name={config.icon} size={20} color={TURQUOISE} />
              <DefaultText
                style={styles.label}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {label}
              </DefaultText>
              <Controller
                control={control}
                name={`sets.${index}.${metric}`}
                render={({ field }) => {
                  const { value, ref, onChange, onBlur } = field;

                  if (metric === 'duration') {
                    return (
                      <DurationInput
                        value={toNumber(value)}
                        expanded={durationExpanded}
                        onPress={onToggleDuration}
                      />
                    );
                  }
                  return (
                    <CardTextInput
                      ref={ref}
                      value={String(value ?? '')}
                      onChange={onChange}
                      onBlur={onBlur}
                      placeholder={placeholder}
                      keyboardType={keyboardType}
                      accessibilityLabel={label}
                    />
                  );
                }}
              />
            </View>
          );
        })}
      </View>
      {metrics.includes('duration') && durationExpanded && (
        <DurationPanelController
          control={control}
          index={index}
          onClose={onToggleDuration}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  controllers: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  label: {
    fontSize: 13,
    textAlign: 'center',
  },
  metric: {
    alignItems: 'center',
    gap: 8,
  },
});
