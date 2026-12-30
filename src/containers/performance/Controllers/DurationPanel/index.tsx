import { Control, Controller } from 'react-hook-form';
import { DurationPanelPicker } from '../../Card/Duration/DurationPanelPicker';
import {
  EditPerformanceFormData,
  EditPerformanceFormValues,
} from '@/src/types/performances/forms';
import { toNumber } from '@/src/utils/common/form';

type DurationPanelControllerProps = {
  control: Control<EditPerformanceFormValues, unknown, EditPerformanceFormData>;
  index: number;
  onClose: () => void;
};

const DurationPanelController = (props: DurationPanelControllerProps) => {
  const { control, index, onClose } = props;

  return (
    <Controller
      control={control}
      name={`sets.${index}.duration`}
      render={({ field }) => (
        <DurationPanelPicker
          value={toNumber(field.value)}
          onChange={(seconds) =>
            field.onChange(seconds === undefined ? '' : String(seconds))
          }
          onClose={onClose}
        />
      )}
    />
  );
};

export default DurationPanelController;
