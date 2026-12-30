import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { IconName } from '@/src/constants/exercises/theme';

type CardIconProps = {
  backgroundColor: string;
  icon: IconName;
  color: string;
};

export default function CardIcon(props: CardIconProps) {
  const { backgroundColor, icon, color } = props;

  return (
    <View style={[styles.iconContainer, { backgroundColor }]}>
      <Ionicons name={icon} size={23} color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
});
