import { useState } from 'react';
import { useFieldArray, useWatch } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import PerformanceSetCard from '../../CreateForm/Controllers/PerformanceSetCard';
import {
  EditPerformanceFormValues,
  PerformanceFormControl,
  PerformanceMetric,
} from '@/src/types/performances/forms';
import AddSetButton from './AddSetButton';

type SetsCardProps = {
  control: PerformanceFormControl;
  metrics: PerformanceMetric[];
  emptySet: EditPerformanceFormValues['sets'][number];
};

export default function SetsCard(props: SetsCardProps) {
  const { control, metrics, emptySet } = props;

  const { fields, append, remove } = useFieldArray({ control, name: 'sets' });
  const sets = useWatch({ control, name: 'sets' }) ?? [];

  const [openDurationId, setOpenDurationId] = useState<string | null>(null);

  const lastSet = sets[sets.length - 1];

  const addSetAvailable = Boolean(
    lastSet &&
    metrics.some((metric) => String(lastSet[metric] ?? '').trim() !== ''),
  );

  const handleRemoveSet = (index: number) => {
    if (fields.length <= 1) return;
    if (fields[index].id === openDurationId) setOpenDurationId(null);
    remove(index);
  };

  return (
    <>
      <View style={styles.sets}>
        {fields.map((field, index) => (
          <PerformanceSetCard
            key={field.id}
            control={control}
            index={index}
            metrics={metrics}
            active={index === fields.length - 1}
            durationExpanded={openDurationId === field.id}
            onToggleDuration={() => {
              setOpenDurationId((current) =>
                current === field.id ? null : field.id,
              );
            }}
            onRemove={() => handleRemoveSet(index)}
            canRemove={fields.length > 1}
          />
        ))}
      </View>

      <AddSetButton
        disabled={!addSetAvailable}
        onPress={() => {
          setOpenDurationId(null);
          append({ ...emptySet });
        }}
      />
    </>
  );
}

const styles = StyleSheet.create({
  sets: {
    gap: 12,
  },
});
