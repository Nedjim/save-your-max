import { useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import Error from '@/src/components/Error';
import Loader from '@/src/components/Loader';
import EditPerformance from '@/src/containers/performances/Edit';
import { usePerformance } from '@/src/hooks/performances';
import Wrapper from '../Wrapper';

const EditPerformancePage = () => {
  const { t } = useTranslation();

  const { id: exerciseId, performanceId } = useLocalSearchParams<{
    id: string;
    performanceId: string;
  }>();

  const { data, isPending, isError } = usePerformance(
    exerciseId,
    performanceId,
  );

  if (isPending) {
    return <Loader />;
  }

  if (isError) {
    return <Error message={t('performances.load_error')} />;
  }

  if (!data) {
    return <Error message={t('performances.not_found')} />;
  }

  const performance = { ...data };

  return (
    <Wrapper>
      <EditPerformance performance={performance} />
    </Wrapper>
  );
};

export default EditPerformancePage;
