import DateTimePicker from '@react-native-community/datetimepicker';
import { useTranslation } from 'react-i18next';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { CARD, TEXT_MUTED, TURQUOISE } from '@/src/constants/common/colors';

type DateTimeModalProps = {
  open: boolean;
  value: Date;
  locale: string;
  onClose: () => void;
  onChange: (date: Date) => void;
  onConfirm: () => void;
};

export default function DateTimeModal(props: DateTimeModalProps) {
  const { open, value, locale, onClose, onChange, onConfirm } = props;
  const { t } = useTranslation();

  return (
    <Modal
      visible={open}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.actions}>
            <Pressable onPress={onClose}>
              <Text style={styles.concelButton}>{t('actions.cancel')}</Text>
            </Pressable>
            <Pressable onPress={onConfirm}>
              <Text style={styles.submitButton}>{t('actions.confirm')}</Text>
            </Pressable>
          </View>
          <DateTimePicker
            value={value}
            mode="date"
            display="spinner"
            themeVariant="dark"
            locale={locale}
            onValueChange={(_, date) => {
              onChange(date);
            }}
          />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.9)',
  },
  modal: {
    backgroundColor: CARD,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 36,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  concelButton: {
    color: TEXT_MUTED,
  },
  submitButton: { color: TURQUOISE, fontWeight: '600' },
});
