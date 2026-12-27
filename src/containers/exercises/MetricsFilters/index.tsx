import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet } from 'react-native';
import { PRCalculation } from '@/src/types/exercises';
import ChipFilters from './Chip';

type MetricsFiltersProps = {
  value: PRCalculation[];
  onChange: (value: PRCalculation[]) => void;
};

type MetricFilter = {
  value: PRCalculation;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
};

export default function MetricsFilters(props: MetricsFiltersProps) {
  const { value, onChange } = props;
  const { t } = useTranslation();

  const filters: MetricFilter[] = [
    {
      value: 'CHARGE',
      label: t('metrics.charge'),
      icon: 'speedometer-outline',
    },
    {
      value: 'DURATION',
      label: t('metrics.duration'),
      icon: 'time-outline',
    },
    {
      value: 'DISTANCE',
      label: t('metrics.distance'),
      icon: 'location-outline',
    },
  ];

  const handleSelect = (metric: PRCalculation) => {
    if (value.includes(metric)) {
      onChange(value.filter((item) => item !== metric));
      return;
    }

    onChange([...value, metric]);
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scrollView}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <ChipFilters
        label={t('exercises.filters_metrics_all')}
        selected={value.length === 0}
        onPress={() => {
          onChange([]);
        }}
      />
      {filters.map((filter) => (
        <ChipFilters
          key={filter.value}
          label={filter.label}
          selected={value.includes(filter.value)}
          onPress={() => {
            handleSelect(filter.value);
          }}
          icon={filter.icon}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flexGrow: 0,
    flexShrink: 0,
    height: 36,
  },

  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingRight: 16,
  },
});
