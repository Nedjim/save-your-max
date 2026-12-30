import { Ionicons } from '@expo/vector-icons';
import { DurationPicker } from 'patine-ui';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  LinearTransition,
  ReduceMotion,
} from 'react-native-reanimated';
import { formatDuration, formatDurationLabel } from './metrics';
import { performanceColors as c, sharedStyles } from './theme';

export function DurationTrigger({
  value,
  expanded,
  onPress,
}: {
  value?: number;
  expanded: boolean;
  onPress: () => void;
}) {
  const label = value == null ? 'Non renseignée' : formatDuration(value);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Durée : ${label}`}
      accessibilityState={{ expanded }}
      onPress={onPress}
      style={[sharedStyles.input, styles.trigger, expanded && styles.active]}
    >
      <Text style={styles.value}>{formatDuration(value)}</Text>
      <Ionicons
        name={expanded ? 'chevron-up' : 'chevron-down'}
        size={14}
        color={c.muted}
      />
    </Pressable>
  );
}

export function DurationPanel({
  value,
  onChange,
  onClose,
}: {
  value?: number;
  onChange: (seconds: number | undefined) => void;
  onClose: () => void;
}) {
  return (
    <Animated.View
      entering={FadeIn.duration(180).reduceMotion(ReduceMotion.System)}
      exiting={FadeOut.duration(140).reduceMotion(ReduceMotion.System)}
      layout={LinearTransition.duration(200).reduceMotion(ReduceMotion.System)}
      style={styles.panel}
    >
      <View style={styles.panelHeader}>
        <View>
          <Text style={sharedStyles.title}>Durée</Text>
          <Text style={sharedStyles.muted}>
            {value == null
              ? 'Sélectionner le temps'
              : formatDurationLabel(value)}
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Réinitialiser la durée"
          onPress={() => onChange(undefined)}
          hitSlop={8}
        >
          <Ionicons name="refresh-outline" size={20} color={c.muted} />
        </Pressable>
      </View>
      <DurationPicker
        value={value ?? 0}
        onValueChange={(seconds) => onChange(seconds)}
        display="wheel"
        showHours
        showSeconds
        variant="flat"
        itemHeight={36}
        visibleItems={3}
        style={styles.picker}
      />
      <Pressable
        accessibilityRole="button"
        onPress={onClose}
        style={styles.done}
      >
        <Text style={styles.doneText}>Terminé</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: 5,
  },
  active: { borderColor: c.primary },
  value: {
    color: c.text,
    fontSize: 16,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  panel: {
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: c.border,
    backgroundColor: c.panel,
    gap: 8,
  },
  picker: { width: '100%' },
  panelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  done: { alignSelf: 'flex-end', paddingVertical: 8, paddingHorizontal: 12 },
  doneText: { color: c.primary, fontWeight: '600', fontSize: 14 },
});
