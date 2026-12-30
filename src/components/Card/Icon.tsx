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
    <View style={[styles.cardIcon, { backgroundColor }]}>
      <Ionicons name={icon} size={20} color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
