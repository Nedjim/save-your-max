import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import PressableCard from '../../../../components/Card/Pressable';
import CardIcon from '@/src/components/Card/Icon';
import {
  DARK_TEAL,
  TEXT_MUTED,
  TURQUOISE,
  WHITE,
} from '@/src/constants/common/colors';

type DateTimeCardProps = {
  locale: string;
  selected: Date;
  onPress: () => void;
};

export default function DateTimeCard(props: DateTimeCardProps) {
  const { t } = useTranslation();
  const { locale, selected, onPress } = props;

  const label = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(selected);

  return (
    <PressableCard
      onPress={onPress}
      chevronDirection="down"
      accessibilityLabel="create-performance-card-date-time-picker"
    >
      <CardIcon
        backgroundColor={DARK_TEAL}
        color={TURQUOISE}
        icon="calendar-number-outline"
      />
      <View style={styles.content}>
        <Text style={styles.title}>
          {t('performances.card_performance_date')}
        </Text>
        <Text style={styles.date}>{label}</Text>
      </View>
    </PressableCard>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    gap: 8,
  },
  title: {
    color: TEXT_MUTED,
    fontSize: 14,
  },
  date: {
    color: WHITE,
    fontSize: 15,
    fontWeight: '500',
  },
});
