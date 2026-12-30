import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Controller } from 'react-hook-form';
import {
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { performanceColors as c, sharedStyles } from './theme';
import type { PerformanceFormControl } from './types';

const toDate = (value?: string) => {
  const date = value ? new Date(value) : new Date();
  return Number.isNaN(date.getTime()) ? new Date() : date;
};

export default function PerformanceDateField({
  control,
  locale = 'fr-FR',
}: {
  control: PerformanceFormControl;
  locale?: string;
}) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(new Date());

  return (
    <Controller
      control={control}
      name="date"
      render={({ field }) => {
        const selected = toDate(field.value);
        const label = new Intl.DateTimeFormat(locale, {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }).format(selected);
        return (
          <>
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                setDraft(selected);
                setOpen(true);
              }}
              style={[sharedStyles.card, styles.trigger]}
            >
              <Ionicons name="calendar-outline" size={26} color={c.text} />
              <View style={{ flex: 1, gap: 3 }}>
                <Text style={sharedStyles.muted}>Date de la performance</Text>
                <Text style={styles.date}>{label}</Text>
              </View>
              <Ionicons name="chevron-down" size={22} color={c.muted} />
            </Pressable>
            {open && Platform.OS === 'android' && (
              <DateTimePicker
                value={selected}
                mode="date"
                onChange={(event, date) => {
                  setOpen(false);
                  if (event.type === 'set' && date)
                    field.onChange(date.toISOString());
                }}
              />
            )}
            {Platform.OS === 'ios' && (
              <Modal
                visible={open}
                transparent
                animationType="slide"
                onRequestClose={() => setOpen(false)}
              >
                <View style={styles.overlay}>
                  <View style={styles.modal}>
                    <View style={styles.actions}>
                      <Pressable onPress={() => setOpen(false)}>
                        <Text style={sharedStyles.muted}>Annuler</Text>
                      </Pressable>
                      <Pressable
                        onPress={() => {
                          field.onChange(draft.toISOString());
                          setOpen(false);
                        }}
                      >
                        <Text style={{ color: c.primary, fontWeight: '600' }}>
                          Valider
                        </Text>
                      </Pressable>
                    </View>
                    <DateTimePicker
                      value={draft}
                      mode="date"
                      display="spinner"
                      themeVariant="dark"
                      locale={locale}
                      onChange={(_, date) => {
                        if (date) setDraft(date);
                      }}
                    />
                  </View>
                </View>
              </Modal>
            )}
          </>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  trigger: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  date: { color: c.text, fontSize: 18, fontWeight: '500' },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.55)',
  },
  modal: {
    backgroundColor: c.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 36,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
