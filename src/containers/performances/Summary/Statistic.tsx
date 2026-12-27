import { formatDate } from 'patine-ui';
import { StyleSheet, Text, View } from 'react-native';
import {
  BORDER_SUBTLE,
  ICE_WHITE,
  TEXT_SECONDARY,
} from '@/src/constants/common/colors';
import { Performance } from '@/src/types/performances';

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
    backgroundColor: BORDER_SUBTLE,
    marginHorizontal: 16,
  },
  statisticLabel: {
    fontSize: 12,
    color: TEXT_SECONDARY,
  },
  statisticValue: {
    fontSize: 26,
    fontWeight: '700',
    color: ICE_WHITE,
  },
  lastDate: {
    fontSize: 17,
    fontWeight: '600',
    color: ICE_WHITE,
  },
});
