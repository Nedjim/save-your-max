import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet, TextInput, View } from 'react-native';
import { CONNECTOR } from '@/src/constants/colors';
import ClearButton from './ClearButton';

type ExercisesSearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function ExercisesSearch(props: ExercisesSearchProps) {
  const { value, onChange } = props;
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Ionicons name="search-outline" size={22} color="#82969D" />

      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={t('exercises.search_placeholder')}
        placeholderTextColor="#82969D"
        selectionColor="#20C5B5"
        style={styles.input}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        clearButtonMode="never"
        accessibilityLabel={t('exercises.search_placeholder')}
      />

      {value.length > 0 && <ClearButton />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 12,
    backgroundColor: '#111F28',
    borderWidth: 1,
    borderColor: CONNECTOR,
    borderRadius: 24,
  },

  input: {
    flex: 1,
    padding: 0,
    color: '#F1F5F5',
    fontSize: 14,
  },
});
