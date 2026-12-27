import { FormFieldError } from '@/src/types/common/forrm';

export const getErrorMessages = (errors: unknown): string[] => {
  if (!errors || typeof errors !== 'object') return [];

  const error = errors as Record<string, unknown>;

  if (typeof error.message === 'string') {
    return [error.message];
  }

  return Object.values(error).flatMap(getErrorMessages);
};

export const toastFormFieldError = (error: FormFieldError) => {
  const [fieldName, content] = error;

  const formattedFieldName =
    fieldName.charAt(0).toUpperCase() + fieldName.slice(1);

  const toastError = `${formattedFieldName}: ${content.message || 'invalid input'}`;

  return toastError;
};
