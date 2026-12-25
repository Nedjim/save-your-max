export type ExerciseSort = 'name-asc' | 'name-desc' | 'date-desc' | 'date-asc';

const SORT_OPTIONS: {
  value: ExerciseSort;
  label: string;
}[] = [
  {
    value: 'name-asc',
    label: 'exercises.filters_sort_nameAsc',
  },
  {
    value: 'name-desc',
    label: 'exercises.filters_sort_nameDesc',
  },
  {
    value: 'date-desc',
    label: 'exercises.filters_sort_dateDesc',
  },
  {
    value: 'date-asc',
    label: 'exercises.filters_sort_dateAsc',
  },
];

export default SORT_OPTIONS;
