import { useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import Wrapper from '../../components/Wrapper';
import Error from '@/src/components/Error';
import Loader from '@/src/components/Loader';
import CreatePerformanceForm from '@/src/containers/performance/CreateForm/CreatePerformanceForm';
import { useExercise } from '@/src/hooks/exercises';

export default function CreatePerformancePage() {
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
      <CreatePerformanceForm exercise={data} />
    </Wrapper>
  );
}
