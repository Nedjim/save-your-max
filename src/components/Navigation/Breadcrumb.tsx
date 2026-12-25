import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Fragment } from 'react/jsx-runtime';
import { GREY, TURQUOISE } from '@/src/constants/colors';

const CONNECTOR = '#526174';

export type Link = {
  label: string;
  onPress?: () => void;
};

type BreadcrumbProps = {
  links: Link[];
};

export default function Breadcrumb(props: BreadcrumbProps) {
  const { links } = props;
  const size = links.length;

  return (
    <View style={styles.breadcrumb}>
      {links.map((link, index) => {
        const { onPress, label } = link;

        const isLast = index === size - 1;
        const isClickable = !isLast && Boolean(onPress);
        const labelStyle = [styles.label, isLast && styles.active];
        const key = `${label}-${index}`;

        return (
          <Fragment key={key}>
            {index > 0 && (
              <Ionicons name="chevron-forward" size={12} color={CONNECTOR} />
            )}

            {isClickable ? (
              <Pressable
                onPress={onPress}
                accessibilityRole="button"
                style={styles.item}
              >
                <Text style={labelStyle} numberOfLines={1}>
                  {label}
                </Text>
              </Pressable>
            ) : (
              <View style={styles.item}>
                <Text style={labelStyle} numberOfLines={1}>
                  {label}
                </Text>
              </View>
            )}
          </Fragment>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  breadcrumb: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
    paddingBottom: 12,
    gap: 6,
  },
  item: {
    flexShrink: 1,
  },
  label: {
    color: GREY,
    fontSize: 12,
    fontWeight: '500',
  },
  active: {
    color: TURQUOISE,
    fontWeight: '600',
  },
});
