import { formatDate } from 'patine-ui';
import { StyleSheet, Text, View } from 'react-native';
import { Performance } from '@/src/types';
import { ACCENT } from '@/src/constants/colors';

const COLORS = {
  background: '#03171C',
  card: '#14262F',
  cardBorder: '#203943',
  primary: ACCENT,
  primaryBackground: '#123A40',
  text: '#F1F7FA',
  secondary: '#91A5AE',
};

type StatisticProps = {
  total: number;
  performances: Performance[];
};

export default function Statistic(props: StatisticProps) {
  const { total, performances } = props;

  const lastPerformance = performances[0];

  return (
    <View style={styles.statistics}>
      <View style={styles.statistic}>
        <Text style={styles.statisticLabel}>Total performances</Text>
        <Text style={styles.statisticValue}>{total}</Text>
      </View>

      <View style={styles.statisticDivider} />

      <View style={styles.statistic}>
        <Text style={styles.statisticLabel}>Dernière activité</Text>

        <Text style={styles.lastDate}>
          {lastPerformance?.date
            ? formatDate(new Date(lastPerformance.date), 'fr-FR', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })
            : 'Aucune'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  statistics: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statistic: {
    flex: 1,
    gap: 8,
  },
  statisticDivider: {
    width: 1,
    height: 42,
    backgroundColor: COLORS.cardBorder,
    marginHorizontal: 16,
  },
  statisticLabel: {
    fontSize: 12,
    color: COLORS.secondary,
  },
  statisticValue: {
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.text,
  },
  lastDate: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.text,
  },
});
