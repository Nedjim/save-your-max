import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  ACCENT,
  BORDER_STRONG,
  TEXT_SECONDARY,
} from '@/src/constants/common/colors';

type HistoryIndicatorProps = {
  variant: 'end' | 'load-more';
  loading?: boolean;
  onPress?: () => void;
};

export default function HistoryIndicator(props: HistoryIndicatorProps) {
  const { variant, loading = false, onPress } = props;

  const { t } = useTranslation();

  const isEnd = variant === 'end';

  const icon = isEnd ? 'checkmark-circle-outline' : 'refresh-outline';

  const label = isEnd
    ? t('states.history_end')
    : loading
      ? t('states.loading_more')
      : t('states.load_more');

  const content = (
    <>
      <View style={styles.line} />

      <View style={styles.content}>
        {loading && !isEnd ? (
          <ActivityIndicator size={16} color={ACCENT} />
        ) : (
          <Ionicons name={icon} size={16} color={ACCENT} />
        )}

        <Text style={styles.label}>{label}</Text>
      </View>

      <View style={styles.line} />
    </>
  );

  if (isEnd) {
    return <View style={styles.container}>{content}</View>;
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={loading || !onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{
        disabled: loading || !onPress,
        busy: loading,
      }}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  line: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: BORDER_STRONG,
  },
  label: {
    color: TEXT_SECONDARY,
    fontSize: 12,
    fontWeight: '500',
  },
  pressed: {
    opacity: 0.6,
  },
});
