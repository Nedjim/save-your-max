import type { Control } from 'react-hook-form';
import type {
  EditPerformanceFormData,
  EditPerformanceFormValues,
} from '@/src/types/performances/forms';

export type PerformanceFormControl = Control<
  EditPerformanceFormValues,
  unknown,
  EditPerformanceFormData
>;

export type PerformanceMetric = Extract<
  keyof EditPerformanceFormValues['sets'][number],
  'weight' | 'reps' | 'duration' | 'distance'
>;
