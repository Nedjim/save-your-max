import { formatDuration } from 'patine-ui';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import { Performance, PerformanceFieldsValue } from '@/src/types';
import DateField from './DateField';
import DefaultField from './DefaultField';
import RepsField from './RepsField';

const FIELDS: PerformanceFieldsValue[] = [
  'distance',
  'duration',
  'weight',
  'reps',
];

type FieldsProps = {
  performance: Performance;
};
export default function Fields({ performance }: FieldsProps) {
  const { t } = useTranslation();
  const { date, sets } = performance;

  return (
    <View style={styles.fields}>
      {sets.map((set) => (
        <View key={set.id}>
          {FIELDS.map((metric) => {
            const value = set[metric];

            if (value == null) return null;

            if (metric === 'reps') {
              return <RepsField value={value} key={metric} />;
            }

            const formattedValue =
              metric === 'duration'
                ? formatDuration(value)
                : `${value} ${t(`performances.${metric}_unit`)}`;

            return (
              <DefaultField
                value={formattedValue}
                metric={metric}
                key={metric}
              />
            );
          })}
        </View>
      ))}

      <DateField date={date} />
    </View>
  );
}

const styles = StyleSheet.create({
  fields: {
    display: 'flex',
    gap: 12,
  },
});
