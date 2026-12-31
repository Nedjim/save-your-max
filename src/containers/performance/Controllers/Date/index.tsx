import { useState } from 'react';
import { Controller } from 'react-hook-form';
import DateTimeModal from '../../Card/DateTime/Modal';
import DateTimeCard from '@/src/containers/performance/Card/DateTime';
import { PerformanceFormControl } from '@/src/types/performances/forms';

const toDate = (value?: string) => {
  const date = value ? new Date(value) : new Date();
  return Number.isNaN(date.getTime()) ? new Date() : date;
};

type PerformanceDateFieldProps = {
  control: PerformanceFormControl;
  locale?: string;
};

export default function PerformanceDateField(props: PerformanceDateFieldProps) {
  const { control, locale = 'fr-FR' } = props;
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(new Date());

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Controller
      control={control}
      name="date"
      render={({ field }) => {
        const selected = toDate(field.value);

        const handleOpen = () => {
          setDraft(selected);
          setOpen(true);
        };

        const handleConfirm = () => {
          field.onChange(draft.toISOString());
          field.onBlur();
          setOpen(false);
        };

        return (
          <>
            <DateTimeCard
              locale={locale}
              selected={selected}
              onPress={handleOpen}
            />
            <DateTimeModal
              open={open}
              value={draft}
              locale={locale}
              onClose={handleClose}
              onChange={setDraft}
              onConfirm={handleConfirm}
            />
          </>
        );
      }}
    />
  );
}
