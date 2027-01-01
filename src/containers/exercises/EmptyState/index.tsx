import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import EmptyState from '../../common/EmptyState';
import ExerciseEmptyIllustration from './Illustration';

export default function ExercisesEmptyState() {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <>
      <EmptyState
        title={t('exercises.empty_exercise_title')}
        description={t('exercises.empty_exercise_description')}
        tagline={t('exercises.empty_exercise_tagline')}
        buttonLabel={t('exercises.empty_exercise_button_label')}
        Illustration={ExerciseEmptyIllustration}
        onPress={() => router.push('/exercises/create')}
      />
    </>
  );
}
