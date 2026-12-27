import { Ionicons } from '@expo/vector-icons';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';
import Animated, { FadeIn } from 'react-native-reanimated';
import {
  BORDER_SLATE,
  DARK_GREY,
  ERROR,
  MODAL_OPACITY,
  TURQUOISE,
  WHITE,
} from '../../constants/common/colors';

type ModalContentProps = {
  children: ReactNode;
  type?: 'error' | 'default';
  title?: string;
  onClose: () => void;
  submitButtonLabel?: string;
  onSubmit?: () => void;
  isPending?: boolean;
};

const ModalContent = (props: ModalContentProps) => {
  const { t } = useTranslation();
  const {
    children,
    title,
    onClose,
    onSubmit,
    submitButtonLabel = t('actions.ok'),
    isPending = false,
    type = 'default',
  } = props;

  return (
    <Animated.View entering={FadeIn} style={styles.modalContainer}>
      <View style={styles.modalContent}>
        <View style={styles.modalHeader}>
          <Ionicons
            name="close"
            onPress={onClose}
            color={DARK_GREY}
            size={16}
            ariaHidden={true}
          />
        </View>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.main}>{children}</View>
        {onSubmit && (
          <View style={styles.modalFooter}>
            <Button
              mode="contained"
              onPress={onClose}
              style={{ backgroundColor: DARK_GREY }}
              labelStyle={{ color: WHITE }}
              uppercase={false}
            >
              {t('actions.cancel')}
            </Button>
            <Button
              mode="contained"
              onPress={onSubmit}
              style={{ backgroundColor: type === 'error' ? ERROR : TURQUOISE }}
              labelStyle={{ color: WHITE }}
              uppercase={false}
              loading={isPending}
              disabled={isPending}
            >
              {submitButtonLabel}
            </Button>
          </View>
        )}
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: MODAL_OPACITY,
  },
  modalHeader: {
    display: 'flex',
    alignItems: 'flex-end',
  },
  modalContent: {
    width: 320,
    padding: 24,
    backgroundColor: 'rgba(28, 35, 44, 0.85);',
    borderRadius: 10,
  },
  modalFooter: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginTop: 24,
    gap: 8,
  },
  title: {
    color: WHITE,
    textAlign: 'center',
    fontSize: 16,
    padding: 16,
    fontWeight: 'bold',
  },
  main: {
    borderColor: BORDER_SLATE,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderTopWidth: 1,
  },
});

export default ModalContent;
