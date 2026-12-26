import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import { IconButton } from 'react-native-paper';
import { TEXT_MUTED } from '@/src/constants/colors';

export default function ClearButton() {
  const { t } = useTranslation();

  return (
    <IconButton
      icon="close"
      size={18}
      iconColor={TEXT_MUTED}
      onPress={() => {
        // onChange('');
      }}
      style={styles.clearButton}
      accessibilityLabel={t('exercises.search_clear')}
    />
  );
}

const styles = StyleSheet.create({
  clearButton: {
    margin: 0,
    width: 32,
    height: 32,
  },
});
