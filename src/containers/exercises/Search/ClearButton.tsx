import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import { IconButton } from 'react-native-paper';

export default function ClearButton() {
  const { t } = useTranslation();

  return (
    <IconButton
      icon="close"
      size={18}
      iconColor="#82969D"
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
