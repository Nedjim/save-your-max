import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, TextInput, View } from 'react-native';
import { ACCENT, CONNECTOR } from '@/src/constants/colors';
import ClearButton from './ClearButton';

type SearchProps = {
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
};

export default function Search(props: SearchProps) {
  const { value, placeholder, onChange } = props;

  return (
    <View style={styles.search}>
      <Ionicons name="search-outline" size={22} color="#82969D" />

      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor="#82969D"
        selectionColor={ACCENT}
        style={styles.input}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        clearButtonMode="never"
        accessibilityLabel={placeholder}
      />

      {value.length > 0 && <ClearButton />}
    </View>
  );
}

const styles = StyleSheet.create({
  search: {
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
