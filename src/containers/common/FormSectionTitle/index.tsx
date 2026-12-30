import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { TURQUOISE, WHITE } from '@/src/constants/common/colors';
import { IconName } from '@/src/constants/exercises/theme';

type FormSectionTitleProps = {
  title: string;
  icon: IconName;
};

const FormSectionTitle = (props: FormSectionTitleProps) => {
  const { title, icon } = props;

  return (
    <View style={styles.section}>
      <Ionicons name={icon} size={26} color={TURQUOISE} />
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginVertical: 12,
  },
  title: {
    flex: 1,
    color: WHITE,
    fontSize: 18,
    fontWeight: '600',
  },
});

export default FormSectionTitle;
