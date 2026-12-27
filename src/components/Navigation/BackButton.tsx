import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';
import { BLACK, GREY } from '@/src/constants/common/colors';

type BackButtonType = {
  onBack?: () => void;
};

export default function BackButton(props: BackButtonType) {
  const { onBack } = props;

  const router = useRouter();

  return (
    <Pressable
      onPress={onBack ?? (() => router.back())}
      style={styles.backButton}
    >
      <Ionicons name="chevron-back-outline" size={24} color={BLACK} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: GREY,
    borderRadius: 30,
    padding: 8,
    gap: 4,
    maxWidth: 120,
  },
});
