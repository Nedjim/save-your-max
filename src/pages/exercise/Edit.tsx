import { useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import Wrapper from '../../components/Wrapper';
import Error from '@/src/components/Error';
import Loader from '@/src/components/Loader';
import EditExerciseForm from '@/src/containers/exercise/EditForm';
import { useExercise } from '@/src/hooks/exercises';

const EditExercisePage = () => {
  const { t } = useTranslation();

  const { id: exerciseId } = useLocalSearchParams<{
    id: string;
    performanceId: string;
  }>();

  const { data: exercise, isPending, isError } = useExercise(exerciseId);

  if (isPending) {
    return <Loader />;
  }

  if (isError) {
    return <Error message={t('performances.load_error')} />;
  }

  if (!exercise) {
    return <Error message={t('performances.not_found')} />;
  }

  return (
    <Wrapper>
      <EditExerciseForm exercise={exercise} />
    </Wrapper>
  );
};

export default EditExercisePage;
