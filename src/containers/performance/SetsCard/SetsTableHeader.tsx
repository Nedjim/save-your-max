import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import DefaultText from '@/src/components/DefaultText';
import { BORDER, MUTED } from '@/src/constants/common/colors';
import { PerformanceFieldsValue } from '@/src/types/performances/forms';
import METRICS from './metrics';

type SetsTableHeaderProps = {
  metrics: PerformanceFieldsValue[];
};

export default function SetsTableHeader(props: SetsTableHeaderProps) {
  const { metrics } = props;
  const { t } = useTranslation();

  return (
    <View style={styles.setsTableHeader}>
      <View style={styles.setColumn}>
        <DefaultText style={styles.setTitle}>
          {t('performances.detail_table_set_header_title')}
        </DefaultText>
      </View>

      {metrics.map((metric) => {
        const metricContent = METRICS[metric];

        return (
          <View key={metric} style={styles.metricColumn}>
            <Ionicons name={metricContent.icon} size={17} color={MUTED} />
            <DefaultText style={styles.metricLabel}>
              {t(`metrics.${metric}`)}
            </DefaultText>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  setsTableHeader: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },
  setColumn: {
    width: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  setTitle: {
    color: MUTED,
    fontSize: 11,
    fontWeight: '500',
  },
  metricColumn: {
    flex: 1,
    gap: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricLabel: {
    color: MUTED,
    fontSize: 11,
    fontWeight: '500',
    textAlign: 'center',
  },
});
