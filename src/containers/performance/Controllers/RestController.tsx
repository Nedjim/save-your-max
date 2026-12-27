import { Control, Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import Input from '@/src/components/Input';
import Label from '@/src/components/Label';
import {
  EditPerformanceFormData,
  EditPerformanceFormValues,
} from '@/src/types/performances/forms';

type RestControllerProps = {
  control: Control<EditPerformanceFormValues, unknown, EditPerformanceFormData>;
};

export default function RestController(props: RestControllerProps) {
  const { control } = props;
  const { t } = useTranslation();

  return (
    <View>
      <Label
        label={t('performances.rest_between_sets_label')}
        nativeId={'performance-rest-between-sets-label'}
      />
      <Controller
        control={control}
        name="restBetweenSets"
        render={({ field: { value, onChange } }) => {
          return (
            <View style={styles.container}>
              <View style={styles.inputContainer}>
                <Input
                  value={String(value ?? '')}
                  onChange={(text) => onChange(text)}
                  id="restBetweenSets"
                  placeholder={t(`performances.rest_between_sets_placeholder`)}
                  numericOnly
                />
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  inputContainer: {
    width: 100,
  },
});
