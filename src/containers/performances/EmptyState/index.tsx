import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import EmptyState from '../../common/EmptyState';
import DeleteExerciseButton from '../../exercise/EditForm/Actions/DeleteButton';
import AddMoreButton from '@/src/components/Buttons/AddMoreButton';
import { ACCENT } from '@/src/constants/common/colors';
import { EMPTY_ACTION_ENTERING } from '@/src/constants/common/screen';
import { PerformanceEmptyIllustration } from './Illustration';

type PerformancesEmptyStateProps = {
  exerciseId: string;
  exerciseTitle: string;
};

function PerformancesEmptyState(props: PerformancesEmptyStateProps) {
  const { exerciseId, exerciseTitle } = props;
  const { t } = useTranslation();
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const handleCreate = () => {
    router.push({
      pathname: '/exercises/[id]/performances/create',
      params: { id },
    });
  };

  return (
    <EmptyState
      title={t('performances.empty_performance_title')}
      description={t('performances.empty_performance_description')}
      Illustration={PerformanceEmptyIllustration}
    >
      <Animated.View entering={EMPTY_ACTION_ENTERING} style={styles.button}>
        <AddMoreButton
          label={t('performances.empty_performance_button_label')}
          onPress={handleCreate}
        />
      </Animated.View>

      <Animated.Text entering={EMPTY_ACTION_ENTERING} style={styles.tagline}>
        {t('performances.empty_performance_tagline')}
      </Animated.Text>

      <Animated.View entering={EMPTY_ACTION_ENTERING} style={styles.button}>
        <DeleteExerciseButton
          exerciseId={exerciseId}
          exerciseTitle={exerciseTitle}
        />
      </Animated.View>
    </EmptyState>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    marginTop: 8,
  },
  tagline: {
    color: ACCENT,
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
});

export default PerformancesEmptyState;
