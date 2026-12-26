import { useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import Wrapper from '../../components/Wrapper';
import Error from '@/src/components/Error';
import Loader from '@/src/components/Loader';
import EditPerformanceForm from '@/src/containers/performance/EditForm';
import { usePerformance } from '@/src/hooks/performances';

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
      <EditPerformanceForm performance={performance} />
    </Wrapper>
  );
};

export default EditPerformancePage;
