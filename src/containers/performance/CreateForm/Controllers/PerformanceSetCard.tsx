import { Ionicons } from '@expo/vector-icons';
import { Controller } from 'react-hook-form';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, {
  FadeInDown,
  FadeOut,
  LinearTransition,
  ReduceMotion,
} from 'react-native-reanimated';
import { DurationPanel, DurationTrigger } from './CompactDurationPicker';
import { METRIC_CONFIG, toNumber } from './metrics';
import { performanceColors as c, sharedStyles } from './theme';
import type { PerformanceFormControl, PerformanceMetric } from './types';

export default function PerformanceSetCard({
  control,
  index,
  metrics,
  active,
  durationExpanded,
  onToggleDuration,
  onRemove,
  canRemove,
  animateEntry,
}: {
  control: PerformanceFormControl;
  index: number;
  metrics: PerformanceMetric[];
  active: boolean;
  durationExpanded: boolean;
  onToggleDuration: () => void;
  onRemove: () => void;
  canRemove: boolean;
  animateEntry: boolean;
}) {
  return (
    <Animated.View
      entering={
        animateEntry
          ? FadeInDown.duration(220).reduceMotion(ReduceMotion.System)
          : undefined
      }
      exiting={FadeOut.duration(160).reduceMotion(ReduceMotion.System)}
      layout={LinearTransition.duration(220).reduceMotion(ReduceMotion.System)}
      style={[sharedStyles.card, styles.card, active && styles.active]}
    >
      <View style={styles.header}>
        <View style={styles.headerTitle}>
          {active && <View style={styles.dot} />}
          <Text style={sharedStyles.title}>Série {index + 1}</Text>
        </View>
        <Pressable
          disabled={!canRemove}
          accessibilityRole="button"
          accessibilityState={{ disabled: !canRemove }}
          accessibilityLabel={`Supprimer la série ${index + 1}`}
          onPress={onRemove}
          hitSlop={10}
          style={!canRemove && styles.disabled}
        >
          <Ionicons name="trash-outline" size={22} color={c.muted} />
        </Pressable>
      </View>
      <View style={styles.row}>
        {metrics.map((metric, i) => {
          const config = METRIC_CONFIG[metric];
          return (
            <View
              key={metric}
              style={[styles.metric, i > 0 && styles.separator]}
            >
              <Ionicons name={config.icon} size={24} color={c.primary} />
              <Text
                style={sharedStyles.label}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {config.label}
              </Text>
              <Controller
                control={control}
                name={`sets.${index}.${metric}`}
                render={({ field }) =>
                  metric === 'duration' ? (
                    <DurationTrigger
                      value={toNumber(field.value)}
                      expanded={durationExpanded}
                      onPress={onToggleDuration}
                    />
                  ) : (
                    <TextInput
                      ref={field.ref}
                      value={String(field.value ?? '')}
                      onChangeText={field.onChange}
                      onBlur={field.onBlur}
                      placeholder={config.placeholder}
                      placeholderTextColor={c.muted}
                      keyboardType={
                        metric === 'weight' || metric === 'distance'
                          ? 'decimal-pad'
                          : 'number-pad'
                      }
                      accessibilityLabel={`${config.label}, série ${index + 1}`}
                      style={[sharedStyles.input, styles.metricInput]}
                    />
                  )
                }
              />
            </View>
          );
        })}
      </View>
      {metrics.includes('duration') && durationExpanded && (
        <Controller
          control={control}
          name={`sets.${index}.duration`}
          render={({ field }) => (
            <DurationPanel
              value={toNumber(field.value)}
              onChange={(seconds) =>
                field.onChange(seconds === undefined ? '' : String(seconds))
              }
              onClose={onToggleDuration}
            />
          )}
        />
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { gap: 20 },
  disabled: { opacity: 0.3 },
  active: { backgroundColor: c.activeCard, borderColor: c.activeBorder },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: c.primary },
  row: { flexDirection: 'row' },
  metric: {
    flex: 1,
    minWidth: 0,
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 6,
  },
  separator: { borderLeftWidth: 1, borderLeftColor: c.border },
  metricInput: { width: '100%', textAlign: 'center', paddingHorizontal: 4 },
});
