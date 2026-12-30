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

        const handleConfirm = () => {
          field.onChange(draft.toISOString());
          setOpen(false);
        };

        return (
          <>
            <DateTimeCard
              locale={locale}
              selected={selected}
              onPress={() => {
                setDraft(selected);
                setOpen(true);
              }}
            />
            <DateTimeModal
              open={open}
              value={draft}
              locale={locale}
              onClose={handleClose}
              onChange={handleClose}
              onConfirm={handleConfirm}
            />
          </>
        );
      }}
    />
  );
}
