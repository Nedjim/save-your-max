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

/**
 * Zod schema for editing a performance entry.
 *
 * This schema validates and transforms the fields of a performance form:
 * 1. **weight** - String from the input, transformed into a number, must be >= 0
 * 2. **reps** - String from the input, transformed into a number, must be >= 0
 * 3. **date** - String (ISO 8601 string)
 *
 * The schema is intended for use with zodResolver in React Hook Form to ensure:
 * 1. Client-side validation of the form values.
 * 2. Automatic transformation of `weight` and `reps` from strings to numbers.
 */

export const editPerformanceSchema = z.object({
  weight: nonNegativeNumber('Weight').optional(),
  reps: nonNegativeNumber('Reps').optional(),
  duration: nonNegativeNumber('Duration').optional(),
  distance: nonNegativeNumber('Distance').optional(),
  date: z.string(),
});
