import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import {
  ACCENT,
  CONNECTOR,
  COOL_GRAY,
  DARKEST_TEAL,
} from '@/src/constants/common/colors';

type ExercisesStepperProps = {
  step: number;
};
export default function ExercisesStepper(props: ExercisesStepperProps) {
  const { step } = props;
  const { t } = useTranslation();

  return (
    <View style={styles.stepper}>
      <View style={styles.stepItem}>
        <View style={[styles.stepCircle, styles.activeStepCircle]}>
          {step === 2 ? (
            <Text style={styles.activeStepText}>✓</Text>
          ) : (
            <Text style={styles.activeStepText}>1</Text>
          )}
        </View>

        <Text style={[styles.stepLabel, step === 1 && styles.activeStepLabel]}>
          {t('exercises.create_step_info')}
        </Text>
      </View>

      <View style={[styles.stepLine, step === 2 && styles.activeStepLine]} />

      <View style={styles.stepItem}>
        <View
          style={[styles.stepCircle, step === 2 && styles.activeStepCircle]}
        >
          <Text style={[styles.stepText, step === 2 && styles.activeStepText]}>
            2
          </Text>
        </View>

        <Text style={[styles.stepLabel, step === 2 && styles.activeStepLabel]}>
          {t('exercises.create_step_metrics')}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
    paddingHorizontal: 32,
  },
  stepItem: {
    alignItems: 'center',
    gap: 8,
  },
  stepCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: CONNECTOR,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeStepCircle: {
    backgroundColor: ACCENT,
    borderColor: ACCENT,
  },
  stepText: {
    color: COOL_GRAY,
    fontWeight: '600',
  },
  activeStepText: {
    color: DARKEST_TEAL,
    fontWeight: '700',
  },
  stepLabel: {
    color: COOL_GRAY,
    fontSize: 13,
  },
  activeStepLabel: {
    color: ACCENT,
    fontWeight: '600',
  },
  stepLine: {
    width: 80,
    height: 2,
    backgroundColor: CONNECTOR,
    marginHorizontal: 12,
    marginBottom: 24,
  },
  activeStepLine: {
    backgroundColor: ACCENT,
  },
});
