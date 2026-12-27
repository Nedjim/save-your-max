export const hasSetMeasurements = <
  T extends {
    weight?: string | number | null;
    reps?: string | number | null;
    duration?: string | number | null;
    distance?: string | number | null;
  },
>(
  set?: T,
): boolean => {
  if (!set) return false;

  return Object.values(set).some(
    (value) =>
      value !== undefined && value !== null && String(value).trim() !== '',
  );
};
