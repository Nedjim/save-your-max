import { DurationPicker } from 'patine-ui';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import {
  ACCENT,
  BORDER_STRONG,
  BORDER_SUBTLE,
  DARKEST_TEAL,
  SURFACE_DARK,
  SURFACE_ELEVATED,
  SURFACE_RAISED,
  TEXT_PRIMARY,
  WHITE,
} from '@/src/constants/common/colors';
import {
  CARD_ENTERING,
  CARD_EXITING,
  CARD_LAYOUT,
} from '@/src/constants/common/screen';

type DurationPanelPickerProps = {
  value?: number;
  onChange: (seconds: number | undefined) => void;
  onClose: () => void;
};

export function DurationPanelPicker(props: DurationPanelPickerProps) {
  const { t } = useTranslation();
  const { value, onChange, onClose } = props;

  return (
    <Animated.View
      entering={CARD_ENTERING}
      exiting={CARD_EXITING}
      layout={CARD_LAYOUT}
      style={styles.panel}
    >
      <DurationPicker
        value={value ?? 0}
        onValueChange={(seconds) => onChange(seconds)}
        display="wheel"
        showHours
        showSeconds
        variant="flat"
        itemHeight={32}
        visibleItems={3}
        style={styles.picker}
      />

      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('performances.card_set_duration_reset')}
          onPress={() => onChange(undefined)}
          style={({ pressed }) => [
            styles.actionButton,
            styles.resetButton,
            pressed && styles.resetPressed,
          ]}
        >
          <Text style={styles.resetText}>{t('actions.reset')}</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          onPress={onClose}
          style={({ pressed }) => [
            styles.actionButton,
            styles.doneButton,
            pressed && styles.donePressed,
          ]}
        >
          <Text style={styles.doneText}>{t('actions.confirm')}</Text>
        </Pressable>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  panel: {
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BORDER_SUBTLE,
    backgroundColor: SURFACE_DARK,
    gap: 12,
  },
  picker: {
    width: '100%',
    color: WHITE,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: BORDER_STRONG,
  },
  actionButton: {
    flex: 1,
    minHeight: 40,
    paddingHorizontal: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetButton: {
    backgroundColor: SURFACE_RAISED,
    borderWidth: 1,
    borderColor: BORDER_STRONG,
  },
  resetPressed: {
    backgroundColor: SURFACE_ELEVATED,
  },
  doneButton: {
    backgroundColor: ACCENT,
  },
  donePressed: {
    opacity: 0.75,
  },
  resetText: {
    color: TEXT_PRIMARY,
    fontWeight: '600',
    fontSize: 14,
  },
  doneText: {
    color: DARKEST_TEAL,
    fontWeight: '700',
    fontSize: 14,
  },
});
