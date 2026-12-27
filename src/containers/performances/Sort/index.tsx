import SortToolbar from '../../common/SortToolbar';
import { PERFORMANCES_SORT_OPTIONS } from '@/src/constants/performances/filters';
import { PerformancesSortType } from '@/src/types/performances/filters';

type PerformancesSortToolbarProps = {
  results: number;
  total: number;
  sortBy: PerformancesSortType;
  setSortBy: (sort: PerformancesSortType) => void;
};

export default function PerformancesSortToolbar(
  props: PerformancesSortToolbarProps,
) {
  const { results, total, sortBy, setSortBy } = props;

  return (
    <SortToolbar
      results={results}
      total={total}
      value={sortBy}
      options={PERFORMANCES_SORT_OPTIONS}
      onChange={setSortBy}
    />
  );
}
