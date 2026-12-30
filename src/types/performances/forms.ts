import { Control } from 'react-hook-form';
import { z } from 'zod';
import { editPerformanceSchema } from '@/src/schemas/performances/edit.schema';
import { PerformanceMeasurements } from '.';

export type PerformanceFormControl = Control<
  EditPerformanceFormValues,
  unknown,
  EditPerformanceFormData
>;

export type PerformanceMetric = Extract<
  keyof EditPerformanceFormValues['sets'][number],
  'weight' | 'reps' | 'duration' | 'distance'
>;

export type PerformanceFieldsValue = keyof PerformanceMeasurements;

/**
 * Type representing the input values managed by the performance form.
 *
 * 1. **date** - Date of the performance (ISO 8601 string)
 * 2. **sets** - List of sets entered in the form
 *    - **id** - Unique identifier (UUID) of an existing set (optional)
 *    - **weight** - Weight entered by the user (string or number, depending on the input component)
 *    - **reps** - Number of repetitions entered by the user
 *    - **duration** - Duration in seconds
 *    - **distance** - Distance entered by the user as a string
 */
export type EditPerformanceFormValues = z.input<typeof editPerformanceSchema>;

export type EditPerformanceFormData = z.output<typeof editPerformanceSchema>;
