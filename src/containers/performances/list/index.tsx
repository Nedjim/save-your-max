import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import DeletePerformanceModal from '../Modals/DeleteModal';
import UpdatePerformanceModal from '../Modals/UpdateModal';
import { DEFAULT_TEXT_COLOR, TURQUOISE, WHITE } from '@/src/constants/colors';
import { Performance } from '@/src/types';
import PerformanceCard from '../card';

type PerformanceListProps = {
  performances: Performance[];
  refetch: () => void;
  total: number;
};

const PerformanceList = (props: PerformanceListProps) => {
  const { performances, refetch, total } = props;

  const { t } = useTranslation();
  const [deletePerformanceId, setDeletePerformanceId] = useState<string | null>(
    null,
  );
  const [updatedPerformance, setUpdatePerformance] =
    useState<Performance | null>(null);

  const onUpdate = (performance: Performance) => {
    setUpdatePerformance(performance);
  };

  const onDelete = (id: string) => {
    setDeletePerformanceId(id);
  };

  return (
    <View style={styles.performanceContent}>
      <View style={styles.historyBanner}>
        <View style={styles.historyBannerContent}>
          <Ionicons name="bar-chart-outline" size={24} color={TURQUOISE} />
          <Text style={styles.historyBannerTitle}>
            {t('performances.history_banner_title')}
          </Text>
        </View>
        <Text style={styles.historyBannerCount}>
          {t('performances.history_banner_result', {
            results: performances.length,
            count: total,
          })}
        </Text>
      </View>
      <FlatList
        data={performances}
        style={styles.performanceList}
        renderItem={({ item }) => {
          return (
            <PerformanceCard
              performance={item}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          );
        }}
        keyExtractor={(performance) => performance.id}
      />

      {updatedPerformance && (
        <UpdatePerformanceModal
          performance={updatedPerformance}
          onClose={() => {
            setUpdatePerformance(null);
          }}
          refetch={refetch}
        />
      )}

      {deletePerformanceId && (
        <DeletePerformanceModal
          id={deletePerformanceId}
          refetch={refetch}
          closeModal={() => {
            setDeletePerformanceId(null);
          }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  performanceContent: {
    flex: 1,
  },
  historyBanner: {
    display: 'flex',
    marginVertical: 24,
    marginHorizontal: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  historyBannerContent: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  historyBannerTitle: {
    color: WHITE,
  },
  historyBannerCount: {
    color: DEFAULT_TEXT_COLOR,
  },
  performanceList: {
    flex: 1,
  },
});

export default PerformanceList;
