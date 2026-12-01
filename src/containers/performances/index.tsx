import { useLocalSearchParams } from 'expo-router';
import Error from '@/src/components/Error';
import Loader from '@/src/components/Loader';
import { usePerformances } from '@/src/hooks/performances';
import ActionsBar from './ActionsBar';
import PerformanceList from './PerformanceList';
import EmptyState from './PerformancesEmptyState';
import PersonalRecord from './PersonalRecord';

function Performances() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const {
    data: dataPerformances,
    isLoading,
    isError,
    error,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePerformances(id);

  let content = null;

  if (isLoading) {
    content = <Loader />;
  }

  if (!isLoading && isError) {
    content = <Error message={error.message} />;
  }

  const total = dataPerformances?.pages[0]?.total ?? 0;

  if (!isLoading && !isError && total === 0) {
    content = <EmptyState refetch={refetch} />;
  }

  const performances =
    dataPerformances?.pages.flatMap((page) => page.data) ?? [];

  return content ? (
    content
  ) : (
    <>
      <PersonalRecord performances={performances} />
      <PerformanceList
        performances={performances}
        refetch={refetch}
        total={total}
      />
      <ActionsBar
        loadMore={() => fetchNextPage()}
        isLoadMoreDisabled={isFetchingNextPage}
        isFetchingNextPage={isFetchingNextPage}
        hasNextPage={hasNextPage}
        refetch={refetch}
      />
    </>
  );
}

export default Performances;
