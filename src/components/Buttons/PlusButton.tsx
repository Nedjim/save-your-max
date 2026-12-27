import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';
import { TURQUOISE, WHITE } from '@/src/constants/common/colors';

type PlusButtonType = {
  onPress: () => void;
  accessibilityLabel: string;
};

function PlusButton(props: PlusButtonType) {
  const { onPress, accessibilityLabel } = props;

  return (
    <Pressable onPress={onPress} accessibilityLabel={accessibilityLabel}>
      <View style={styles.plusButton}>
        <Ionicons name="add" size={20} color={WHITE} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  plusButton: {
    backgroundColor: TURQUOISE,
    padding: 8,
    borderRadius: 20,
  },
});
export default PlusButton;
