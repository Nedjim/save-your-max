import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BLACK, GREY, WHITE } from '@/src/constants/common/colors';
import BackButton from './BackButton';
import Breadcrumb, { Link } from './Breadcrumb';

type TopNavigationProps = {
  title: string;
  backLabel?: string;
  showBack?: boolean;
  onBack?: () => void;
  onRightPress?: () => void;
  links?: Link[];
};

export default function TopNavigation({
  title,
  backLabel,
  showBack = true,
  onBack,
  onRightPress,
  links = [],
}: TopNavigationProps) {
  const hasBreadcrumbs = links.length > 0;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.side}>
          {showBack && <BackButton onBack={onBack} />}
        </View>

        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>

        <View style={[styles.side, styles.right]}>
          {onRightPress && (
            <Pressable onPress={onRightPress} style={styles.actionButton}>
              <Ionicons name="settings-sharp" size={24} color={BLACK} />
            </Pressable>
          )}
        </View>
      </View>

      {hasBreadcrumbs && <Breadcrumb links={links} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
  },
  header: {
    height: 72,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  side: {
    width: 120,
    alignItems: 'flex-start',
  },
  right: {
    alignItems: 'flex-end',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    color: WHITE,
    fontSize: 18,
    fontWeight: '600',
  },
  actionButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GREY,
  },
});
