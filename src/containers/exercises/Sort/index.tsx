import SortToolbar from '../../common/SortToolbar';
import { EXERCISES_SORT_OPTIONS } from '@/src/constants/exercises/filters';
import { ExercisesSortType } from '@/src/types/exercises/filters';

type ExercisesSortToolbarProps = {
  results: number;
  total: number;
  sortBy: ExercisesSortType;
  setSortBy: (sort: ExercisesSortType) => void;
};

export default function ExercisesSortToolbar(props: ExercisesSortToolbarProps) {
  const { results, total, sortBy, setSortBy } = props;

  return (
    <SortToolbar
      results={results}
      total={total}
      value={sortBy}
      options={EXERCISES_SORT_OPTIONS}
      onChange={setSortBy}
    />
  );
}
