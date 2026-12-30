import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';
import DefaultText from '@/src/components/DefaultText';
import { TEXT_MUTED, TURQUOISE } from '@/src/constants/common/colors';

type CardSetHeaderProps = {
  index: number;
  active: boolean;
  canRemove: boolean;
  onRemove: () => void;
};

export default function CardSetHeader(props: CardSetHeaderProps) {
  const { index, active, canRemove, onRemove } = props;
  const { t } = useTranslation();
  const setNumber = index + 1;

  return (
    <View style={styles.header}>
      <View style={styles.headerTitle}>
        {active && <View style={styles.dot} />}
        <DefaultText style={styles.title}>
          {t('performances.card_set_title', { value: setNumber })}
        </DefaultText>
      </View>
      <Pressable
        disabled={!canRemove}
        accessibilityRole="button"
        accessibilityState={{ disabled: !canRemove }}
        accessibilityLabel={t('performances.card_set_accessibility_label', {
          value: setNumber,
        })}
        onPress={onRemove}
        hitSlop={10}
        style={!canRemove && styles.disabled}
      >
        <Ionicons name="trash-outline" size={20} color={TEXT_MUTED} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: TURQUOISE,
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  disabled: {
    opacity: 0.3,
  },
});
