import { Control, Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import Input from '@/src/components/Input';
import Label from '@/src/components/Label';
import {
  EditExerciseFormData,
  EditExerciseFormValues,
} from '@/src/types/exercises/forms';

type TitleControllerProps = {
  control: Control<EditExerciseFormValues, unknown, EditExerciseFormData>;
};

export default function TitleController(props: TitleControllerProps) {
  const { t } = useTranslation();
  const { control } = props;

  return (
    <View style={styles.controller}>
      <Label
        label={t('exercises.create_title_label')}
        nativeId="create-exercise-title"
      />
      <Controller
        control={control}
        name="title"
        render={({ field: { value, onChange } }) => (
          <Input
            id="create-exercise-title"
            placeholder={t('exercises.create_title_placeholder')}
            value={value}
            onChange={onChange}
            textContentType="none"
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  controller: {
    display: 'flex',
    gap: 8,
  },
});
