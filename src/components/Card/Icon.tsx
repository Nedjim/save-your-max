import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { BACKGROUND } from '@/src/constants/common/colors';
import { IconName } from '@/src/constants/exercises/theme';

type CardIconProps = {
  icon: IconName;
  color: string;
  backgroundColor?: string;
};

export default function CardIcon(props: CardIconProps) {
  const { backgroundColor = BACKGROUND, icon, color } = props;

  return (
    <View style={[styles.cardIcon, { backgroundColor }]}>
      <Ionicons name={icon} size={20} color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  cardIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
