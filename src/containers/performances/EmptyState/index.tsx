import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import EmptyState from '../../common/EmptyState';
import { PerformanceEmptyIllustration } from './Illustration';

function PerformancesEmptyState() {
  const { t } = useTranslation();
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  return (
    <EmptyState
      title={t('performances.empty_performance_title')}
      description={t('performances.empty_performance_description')}
      tagline={t('performances.empty_performance_tagline')}
      buttonLabel={t('performances.empty_performance_button_label')}
      Illustration={PerformanceEmptyIllustration}
      onPress={() =>
        router.push({
          pathname: '/exercises/[id]/performances/create',
          params: { id },
        })
      }
    />
  );
}

export default PerformancesEmptyState;
