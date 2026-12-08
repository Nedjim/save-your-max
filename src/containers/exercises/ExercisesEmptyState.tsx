import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import EmptyState from '@/src/components/EmptyState';

function ExercisesEmptyState() {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <Animated.View
      entering={FadeIn}
      exiting={FadeOut}
      style={styles.emptyExercises}
    >
      <EmptyState
        description={t('exercises.empty_state_description')}
        buttonTitle={t('exercises.empty_state_button')}
        onPressButton={() => router.push('/exercises/create')}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  emptyExercises: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
  },
});

export default ExercisesEmptyState;
