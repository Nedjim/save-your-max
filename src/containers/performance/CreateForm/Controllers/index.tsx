import { Ionicons } from '@expo/vector-icons';
import { useRef, useState } from 'react';
import { useFieldArray, useWatch } from 'react-hook-form';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  FadeInDown,
  LinearTransition,
  ReduceMotion,
} from 'react-native-reanimated';
import type { EditPerformanceFormValues } from '@/src/types/performances/forms';
import { METRIC_CONFIG, orderMetrics } from './metrics';
import PerformanceDateField from './PerformanceDateField';
import PerformanceRecap from './PerformanceRecap';
import PerformanceRestField from './PerformanceRestField';
import PerformanceSetCard from './PerformanceSetCard';
import { performanceColors as c, sharedStyles } from './theme';
import type { PerformanceFormControl, PerformanceMetric } from './types';

export type { PerformanceMetric } from './types';

export default function PerformanceControllers({
  control,
  metrics: unorderedMetrics,
  exerciseTitle,
  emptySet,
  locale,
}: {
  control: PerformanceFormControl;
  metrics: PerformanceMetric[];
  exerciseTitle: string;
  emptySet: EditPerformanceFormValues['sets'][number];
  locale?: string;
}) {
  const metrics = orderMetrics(unorderedMetrics);
  const { fields, append, remove } = useFieldArray({ control, name: 'sets' });
  const sets = useWatch({ control, name: 'sets' }) ?? [];
  const initialSetIds = useRef(new Set(fields.map((field) => field.id)));
  const [openDurationId, setOpenDurationId] = useState<string | null>(null);
  const lastSet = sets[sets.length - 1];
  const canAdd = Boolean(
    lastSet &&
    metrics.some((metric) => String(lastSet[metric] ?? '').trim() !== ''),
  );

  const removeSet = (index: number) => {
    if (fields.length <= 1) return;
    if (fields[index].id === openDurationId) setOpenDurationId(null);
    remove(index);
  };

  return (
    <Animated.View
      entering={FadeInDown.duration(260).reduceMotion(ReduceMotion.System)}
      style={styles.container}
    >
      <View style={[sharedStyles.card, styles.exercise]}>
        <Ionicons name="barbell-outline" size={32} color={c.primary} />
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={sharedStyles.title}>{exerciseTitle}</Text>
          <Text style={sharedStyles.muted}>
            {metrics.map((metric) => METRIC_CONFIG[metric].label).join(' · ')}
          </Text>
        </View>
      </View>
      <PerformanceDateField control={control} locale={locale} />
      <PerformanceRestField control={control} />
      <View style={styles.sectionHeader}>
        <Ionicons name="layers-outline" size={26} color={c.primary} />
        <Text style={styles.sectionTitle}>Séries</Text>
        <View style={styles.counter}>
          <Text style={styles.counterText}>{fields.length}</Text>
        </View>
      </View>
      <View style={styles.sets}>
        {fields.map((field, index) => (
          <PerformanceSetCard
            key={field.id}
            control={control}
            index={index}
            metrics={metrics}
            active={index === fields.length - 1}
            durationExpanded={openDurationId === field.id}
            onToggleDuration={() =>
              setOpenDurationId((current) =>
                current === field.id ? null : field.id,
              )
            }
            onRemove={() => removeSet(index)}
            canRemove={fields.length > 1}
            animateEntry={!initialSetIds.current.has(field.id)}
          />
        ))}
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: !canAdd }}
        disabled={!canAdd}
        onPress={() => {
          setOpenDurationId(null);
          append({ ...emptySet });
        }}
        style={[styles.addButton, !canAdd && styles.disabled]}
      >
        <Ionicons name="add" size={24} color={c.primary} />
        <Text style={styles.addText}>Ajouter une série</Text>
      </Pressable>
      <Animated.View
        layout={LinearTransition.duration(220).reduceMotion(
          ReduceMotion.System,
        )}
      >
        <PerformanceRecap control={control} metrics={metrics} />
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 20 },
  exercise: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 4,
  },
  sectionTitle: { flex: 1, color: c.text, fontSize: 22, fontWeight: '600' },
  counter: {
    minWidth: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: c.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  counterText: { color: '#001C22', fontWeight: '700', fontSize: 17 },
  sets: { gap: 12 },
  addButton: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: c.primary,
    borderRadius: 26,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  addText: { color: c.primary, fontSize: 16, fontWeight: '600' },
  disabled: { opacity: 0.4 },
});
