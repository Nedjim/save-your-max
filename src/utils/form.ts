export const getErrorMessages = (errors: unknown): string[] => {
  if (!errors || typeof errors !== 'object') return [];

  const error = errors as Record<string, unknown>;

  if (typeof error.message === 'string') {
    return [error.message];
  }

  return Object.values(error).flatMap(getErrorMessages);
};
