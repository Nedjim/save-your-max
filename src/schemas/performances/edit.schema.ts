import * as z from 'zod';

const nonNegativeNumber = (field: string) =>
  z
    .string()
    .trim()
    .transform(Number)
    .refine((val) => !isNaN(val), {
      message: `${field} must be a number`,
    })
    .refine((val) => val >= 0, {
      message: `${field} must not be lower than 0`,
    });

const nonNegativeDecimal = (field: string) =>
  z
    .string()
    .optional()
    .transform((value) => {
      if (value === undefined || value.trim() === '') return undefined;
      return Number(value.replace(',', '.'));
    })
    .pipe(
      z
        .number({
          error: `${field} must be a number`,
        })
        .nonnegative()
        .optional(),
    );
/**
 * Zod schema for a performance set.
 *
 * This schema validates and transforms the measurements recorded for a single
 * set. All measurements are optional, allowing a set to be partially filled in.
 *
 * Fields:
 * 1. **weight** - String from the input, transformed into a non-negative number.
 * 2. **reps** - String from the input, transformed into a non-negative number.
 * 3. **duration** - Number representing the duration in seconds, must be a
 *    non-negative integer.
 * 4. **distance** - String from the input, transformed into a non-negative
 *    number. Supports both comma and dot as decimal separators.
 *
 * The schema is intended for use with zodResolver in React Hook Form to ensure:
 * 1. Client-side validation of each set's measurements.
 * 2. Automatic transformation of input values into numbers.
 * 3. Support for partially completed or empty sets.
 */

const performanceSetSchema = z.object({
  weight: nonNegativeDecimal('Weight').optional(),
  reps: nonNegativeNumber('Reps').optional(),
  duration: z.number().int().nonnegative().optional(),
  distance: nonNegativeDecimal('Distance').optional(),
});

/**
 * Zod schema for editing a performance entry.
 *
 * This schema validates and transforms the fields of a performance form:
 *
 * 1. **sets** - Required array of performance sets. Each set contains its own
 *    optional measurements. The array can be empty.
 * 2. **date** - String representing the performance date.
 *
 * The schema is intended for use with zodResolver in React Hook Form to ensure:
 * 1. Client-side validation of the performance data.
 * 2. Validation and transformation of each set's measurements.
 * 3. Support for performances containing zero, one, or multiple sets.
 */
export const editPerformanceSchema = z.object({
  sets: z.array(performanceSetSchema),
  date: z.string(),
});
