/**
 * Represents a validation error returned by React Hook Form.
 *
 * This type describes the structure of an error object associated with a form field.
 * It is typically used to display validation feedback in the UI.
 *
 * @property {string} [message] - Human-readable error message describing the validation issue.
 * @property {{ name: string }} [ref] - Reference to the input element associated with the error.
 * Contains the field name.
 * @property {string} [type] - Type of validation error (e.g., "required", "min", "maxLength").
 *
 * @example
 * const error: FormError = {
 *   message: "This field is required",
 *   type: "required",
 *   ref: { name: "email" }
 * };
 */
export type FormError = {
  message?: string;
  ref?: { name: string };
  type?: string;
};

export type FormFieldError = [string, FormError];
