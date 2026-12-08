import { useLocalSearchParams } from 'expo-router';
import Error from '@/src/components/Error';
import Loader from '@/src/components/Loader';
import CreatePerformance from '@/src/containers/performances/CreatePerformance';
import { useExercise } from '@/src/hooks/exercises';
import Wrapper from '../Wrapper';

const CreatePerformancePage = () => {
  const { id: exerciseId } = useLocalSearchParams<{ id: string }>();
  const { data, isLoading, isError, error } = useExercise(exerciseId);

  if (isLoading) {
    return <Loader />;
  }

  if (!isLoading && isError) {
    return <Error message={error.message} />;
  }

  if (!data) {
    return <Error message="Exercise not found" />;
  }

  return (
    <Wrapper>
      <CreatePerformance exercise={data} />
    </Wrapper>
  );
};

export default CreatePerformancePage;
