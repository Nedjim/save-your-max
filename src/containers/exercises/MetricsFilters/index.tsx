import { ScrollView, StyleSheet } from 'react-native';
import { METRICS_CONFIG } from '@/src/constants/exercises/metric-theme';
import { METRICS_ORDER } from '@/src/schemas/exercises/create.schema';
import { PRCalculation } from '@/src/types/exercises';
import ChipFilters from './Chip';

type MetricsFiltersProps = {
  selectedMetrics: PRCalculation[];
  onChange: (value: PRCalculation[]) => void;
};

export default function MetricsFilters(props: MetricsFiltersProps) {
  const { selectedMetrics, onChange } = props;

  const handleSelect = (metric: PRCalculation) => {
    if (selectedMetrics.includes(metric)) {
      onChange(selectedMetrics.filter((item) => item !== metric));
      return;
    }

    onChange([...selectedMetrics, metric]);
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
        selected={selectedMetrics.length === 0}
        onPress={() => {
          onChange([]);
        }}
      />
      {METRICS_ORDER.map((metric) => {
        const config = METRICS_CONFIG[metric];
        const { icon } = config;

        return (
          <ChipFilters
            key={metric}
            value={metric}
            selected={selectedMetrics.includes(metric)}
            onPress={() => {
              handleSelect(metric);
            }}
            icon={icon}
          />
        );
      })}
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
