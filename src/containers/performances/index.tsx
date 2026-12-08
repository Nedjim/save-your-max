import { useLocalSearchParams } from 'expo-router';
import PerformanceList from './list';
import Error from '@/src/components/Error';
import Loader from '@/src/components/Loader';
import { usePerformances } from '@/src/hooks/performances';
import ActionsBar from './list/ActionsBar';
import EmptyState from './states/PerformancesEmptyState';

function Performances() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const {
    data: performancesData,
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

  const total = performancesData?.pages[0]?.total ?? 0;

  if (!isLoading && !isError && total === 0) {
    content = <EmptyState />;
  }

  const performances =
    performancesData?.pages.flatMap((page) => page.data) ?? [];

  return content ? (
    content
  ) : (
    <>
      {/* <PersonalRecord performances={performances} /> */}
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
      />
    </>
  );
}

export default Performances;
