import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import DefaultText from '@/src/components/DefaultText';
import {
  ACCENT,
  BORDER,
  CARD,
  CARD_SECONDARY,
  MUTED,
  WHITE,
} from '@/src/constants/common/colors';

type SummaryCardProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  description?: string;
};

export default function SummaryCard(props: SummaryCardProps) {
  const { icon, label, value, description } = props;

  return (
    <View style={styles.summaryCard}>
      <View style={styles.title}>
        <View style={styles.icon}>
          <Ionicons name={icon} size={21} color={ACCENT} />
        </View>
        <DefaultText style={styles.label}>{label}</DefaultText>
      </View>
      <DefaultText style={styles.value}>{value}</DefaultText>
      {description && (
        <DefaultText style={styles.description}>{description}</DefaultText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  summaryCard: {
    flex: 1,
    gap: 4,
    padding: 16,
    borderRadius: 20,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
  },
  title: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    gap: 8,
  },
  icon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: CARD_SECONDARY,
  },
  label: {
    flex: 1,
    color: MUTED,
    fontSize: 12,
    fontWeight: '500',
  },
  value: {
    color: WHITE,
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 30,
    letterSpacing: -1,
    fontVariant: ['tabular-nums'],
  },
  description: {
    color: MUTED,
    fontSize: 12,
  },
});
