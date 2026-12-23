import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { DEFAULT_TEXT_COLOR, TURQUOISE, WHITE } from '@/src/constants/colors';
import { Performance } from '@/src/types';
import PerformanceCard from '../card';

type PerformanceListProps = {
  performances: Performance[];
  total: number;
};

const PerformanceList = (props: PerformanceListProps) => {
  const { performances, total } = props;
  const { id: exerciceId } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { t } = useTranslation();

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
            <Pressable
              onPress={() =>
                router.push({
                  pathname: '/exercises/[id]/performances/[performanceId]/edit',
                  params: { id: exerciceId, performanceId: item.id },
                })
              }
            >
              <PerformanceCard performance={item} />
            </Pressable>
          );
        }}
        keyExtractor={(performance) => performance.id}
      />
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
