import { formatDuration } from 'patine-ui';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import { Performance } from '@/src/types/performances';
import SummaryCard from './Card';

type DetailSummaryProps = {
  sets: Performance['sets'];
  restBetweenSets: Performance['restBetweenSets'];
};

export default function DetailSummary(props: DetailSummaryProps) {
  const { sets, restBetweenSets } = props;
  const { t } = useTranslation();

  const setsCount = String(sets.length);
  const restValue =
    restBetweenSets === null ? '—' : formatDuration(restBetweenSets);

  return (
    <View style={styles.summary}>
      <SummaryCard
        icon="layers-outline"
        label={t('performances.detail_summary_sets_label')}
        value={setsCount}
      />
      <SummaryCard
        icon="timer-outline"
        label={t('performances.detail_summary_rest_label')}
        value={restValue}
        description={t('performances.detail_summary_rest_description')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  summary: {
    flexDirection: 'row',
    gap: 12,
  },
});
