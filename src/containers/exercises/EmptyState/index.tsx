import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import EmptyState from '../../common/EmptyState';
import AddMoreButton from '@/src/components/Buttons/AddMoreButton';
import { ACCENT } from '@/src/constants/common/colors';
import { EMPTY_ACTION_ENTERING } from '@/src/constants/common/screen';
import ExerciseEmptyIllustration from './Illustration';

export default function ExercisesEmptyState() {
  const { t } = useTranslation();
  const router = useRouter();

  const handleCreate = () => {
    router.push('/exercises/create');
  };

  return (
    <>
      <EmptyState
        title={t('exercises.empty_exercise_title')}
        description={t('exercises.empty_exercise_description')}
        Illustration={ExerciseEmptyIllustration}
      >
        <Animated.View entering={EMPTY_ACTION_ENTERING} style={styles.button}>
          <AddMoreButton
            label={t('exercises.empty_exercise_button_label')}
            onPress={handleCreate}
          />
        </Animated.View>

        <Animated.Text entering={EMPTY_ACTION_ENTERING} style={styles.tagline}>
          {t('exercises.empty_exercise_tagline')}
        </Animated.Text>
      </EmptyState>
    </>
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
