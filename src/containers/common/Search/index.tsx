import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, TextInput, View } from 'react-native';
import {
  ACCENT,
  CONNECTOR,
  SURFACE_DARK,
  TEXT_MUTED,
  TEXT_PRIMARY,
} from '@/src/constants/common/colors';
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
      <Ionicons name="search-outline" size={22} color={TEXT_MUTED} />
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={TEXT_MUTED}
        selectionColor={ACCENT}
        style={styles.input}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        clearButtonMode="never"
        accessibilityLabel={placeholder}
      />

      {value.length > 0 && <ClearButton onPress={() => onChange('')} />}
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
    backgroundColor: SURFACE_DARK,
    borderWidth: 1,
    borderColor: CONNECTOR,
    borderRadius: 24,
  },

  input: {
    flex: 1,
    padding: 0,
    color: TEXT_PRIMARY,
    fontSize: 14,
  },
});
