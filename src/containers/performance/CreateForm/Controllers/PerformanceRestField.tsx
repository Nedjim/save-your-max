import { Ionicons } from '@expo/vector-icons';
import { Controller } from 'react-hook-form';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { performanceColors as c, sharedStyles } from './theme';
import type { PerformanceFormControl } from './types';

export default function PerformanceRestField({
  control,
}: {
  control: PerformanceFormControl;
}) {
  return (
    <Controller
      control={control}
      name="restBetweenSets"
      render={({ field }) => (
        <View style={[sharedStyles.card, styles.card]}>
          <Ionicons name="time-outline" size={24} color={c.muted} />
          <View style={{ flex: 1, gap: 10 }}>
            <Text style={sharedStyles.title}>
              Temps de récupération entre les séries
            </Text>
            <TextInput
              ref={field.ref}
              value={String(field.value ?? '')}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              placeholder="Ex. 90"
              placeholderTextColor={c.muted}
              keyboardType="number-pad"
              accessibilityLabel="Temps de récupération en secondes"
              style={[sharedStyles.input, styles.input]}
            />
            <Text style={sharedStyles.muted}>Optionnel · en secondes</Text>
          </View>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  input: { width: 130 },
});
