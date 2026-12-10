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

export default function Fields(props: FieldsProps) {
  const { t } = useTranslation();
  const { performance } = props;
  const { date } = performance;

  return (
    <View style={styles.fields}>
      {FIELDS.map((metric, key) => {
        const value = performance[metric];

        if (!value) return null;

        if (metric === 'reps') {
          return <RepsField value={value} key={key} />;
        }

        let formattedValue = '';

        if (metric === 'duration') {
          formattedValue = formatDuration(value);

          return (
            <DefaultField value={formattedValue} metric={metric} key={key} />
          );
        }

        formattedValue = `${value} ${t(`performances.${metric}_unit`)}`;

        return (
          <DefaultField value={formattedValue} metric={metric} key={key} />
        );
      })}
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
