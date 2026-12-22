import { useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import Error from '@/src/components/Error';
import Loader from '@/src/components/Loader';
import CreatePerformance from '@/src/containers/performances/create';
import { useExercise } from '@/src/hooks/exercises';
import Wrapper from '../Wrapper';

const CreatePerformancePage = () => {
  const { t } = useTranslation();

  const { id: exerciseId } = useLocalSearchParams<{ id: string }>();
  const { data, isPending, isError } = useExercise(exerciseId);

  if (isPending) {
    return <Loader />;
  }

  if (isError) {
    return <Error message={t('performances.exercise_load_error')} />;
  }

  if (!data) {
    return <Error message={t('performances.exercise_not_found')} />;
  }

  return (
    <Wrapper>
      <CreatePerformance exercise={data} />
    </Wrapper>
  );
};

export default CreatePerformancePage;
