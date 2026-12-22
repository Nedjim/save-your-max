import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import EmptyState from '@/src/components/EmptyState';

function PerformancesEmptyState() {
  const router = useRouter();
  const { t } = useTranslation();
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <Animated.View
      entering={FadeIn}
      exiting={FadeOut}
      style={styles.emptyPerformances}
    >
      <EmptyState
        description={t('performances.empty_state_description')}
        buttonTitle={t('actions.create')}
        onPressButton={() => {
          router.push({
            pathname: '/exercises/[id]/performances/create',
            params: { id },
          });
        }}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  emptyPerformances: {
    flex: 1,
    display: 'flex',
    marginTop: 40,
  },
});

export default PerformancesEmptyState;
