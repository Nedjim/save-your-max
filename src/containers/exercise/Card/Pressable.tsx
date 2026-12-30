import { Ionicons } from '@expo/vector-icons';
import { ReactElement, ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import {
  ACCENT,
  CARD,
  CONNECTOR,
  SURFACE_RAISED,
  SURFACE_VARIANT,
  TEXT_MUTED,
} from '@/src/constants/common/colors';

type ChevronDirection = 'right' | 'down';

type PressableCardProps = {
  children: ReactNode;
  onPress?: () => void;
  chevronDirection?: ChevronDirection;
  accessibilityLabel?: string;
};

const CHEVRON_BY_DIRECTION: Record<ChevronDirection, ReactElement> = {
  right: <Ionicons name="chevron-forward" size={20} color={CONNECTOR} />,
  down: <Ionicons name="chevron-down" size={22} color={TEXT_MUTED} />,
};

export default function PressableCard(props: PressableCardProps) {
  const { children, chevronDirection, accessibilityLabel, onPress } = props;

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      >
        {children}
        {chevronDirection && CHEVRON_BY_DIRECTION[chevronDirection]}
      </Pressable>
    );
  }

  return <View style={styles.card}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: CARD,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: SURFACE_RAISED,
  },

  cardPressed: {
    backgroundColor: SURFACE_VARIANT,
    borderColor: ACCENT,
  },
});
