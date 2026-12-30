import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { TURQUOISE, WHITE } from '@/src/constants/common/colors';

type FormHeaderSectionProps = {
  title: string;
};

const FormHeaderSection = (props: FormHeaderSectionProps) => {
  const { title } = props;

  return (
    <View style={styles.sectionHeader}>
      <Ionicons name="layers-outline" size={26} color={TURQUOISE} />
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginVertical: 12,
  },
  sectionTitle: {
    flex: 1,
    color: WHITE,
    fontSize: 18,
    fontWeight: '600',
  },
});

export default FormHeaderSection;
