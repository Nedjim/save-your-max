import { Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import CardIcon from '@/src/components/Card/Icon';
import PressableCard from '@/src/components/Card/Pressable';
import CardTextInput from '@/src/components/Card/TextInput';
import {
  DARK_TEAL,
  TEXT_MUTED,
  TURQUOISE,
} from '@/src/constants/common/colors';
import { PerformanceFormControl } from '@/src/types/performances/forms';

type PerformanceRestFieldProps = {
  control: PerformanceFormControl;
};

export default function PerformanceRestField(props: PerformanceRestFieldProps) {
  const { t } = useTranslation();
  const { control } = props;

  return (
    <Controller
      control={control}
      name="restBetweenSets"
      render={({ field }) => {
        const { ref, onBlur, onChange } = field;

        return (
          <PressableCard accessibilityLabel="create-performance-card-rest-between-sets">
            <CardIcon
              backgroundColor={DARK_TEAL}
              color={TURQUOISE}
              icon="time-outline"
            />
            <View style={styles.content}>
              <Text style={styles.title}>
                {t('performances.card_rest_between_sets')}
              </Text>
              <View style={styles.inputContainer}>
                <CardTextInput
                  ref={ref}
                  onBlur={onBlur}
                  onChange={onChange}
                  keyboardType="number-pad"
                  placeholder={t(
                    'performances.card_rest_between_sets_placeholder',
                  )}
                  accessibilityLabel={t('performances.card_rest_between_sets')}
                  value={String(field.value ?? '')}
                />
                <Text style={styles.unit}>
                  {t('performances.card_rest_between_sets_unit')}
                </Text>
              </View>
            </View>
          </PressableCard>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    gap: 8,
  },
  title: {
    color: TEXT_MUTED,
    fontSize: 14,
  },
  inputContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  unit: {
    color: TEXT_MUTED,
    fontSize: 13,
  },
});
