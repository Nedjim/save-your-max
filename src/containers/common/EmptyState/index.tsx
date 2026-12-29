import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import AddMoreButton from '@/src/components/Buttons/AddMoreButton';
import {
  ACCENT,
  TEXT_MUTED,
  TEXT_PRIMARY,
} from '@/src/constants/common/colors';
import {
  EMPTY_ACTION_ENTERING,
  EMPTY_CONTENT_ENTERING,
  EMPTY_ILLUSTRATION_ENTERING,
} from '@/src/constants/common/screen';

type EmptyStateProps = {
  title: string;
  description: string;
  buttonLabel: string;
  tagline?: string;
  Illustration: React.ComponentType;
  onPress: () => void;
};

const EmptyState = (props: EmptyStateProps) => {
  const { title, description, buttonLabel, tagline, onPress, Illustration } =
    props;

  return (
    <View style={styles.container}>
      <Animated.View entering={EMPTY_ILLUSTRATION_ENTERING}>
        <Illustration />
      </Animated.View>

      <Animated.View entering={EMPTY_CONTENT_ENTERING} style={styles.content}>
        <Text style={styles.title}>{title}</Text>

        <Text style={styles.description}>{description}</Text>
      </Animated.View>

      <Animated.View
        entering={EMPTY_ACTION_ENTERING}
        style={styles.buttonContainer}
      >
        <AddMoreButton label={buttonLabel} onPress={onPress} />
      </Animated.View>

      {tagline && (
        <Animated.Text entering={EMPTY_ACTION_ENTERING} style={styles.tagline}>
          {tagline}
        </Animated.Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
    gap: 24,
  },
  content: {
    alignItems: 'center',
    gap: 10,
  },
  title: {
    color: TEXT_PRIMARY,
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  description: {
    color: TEXT_MUTED,
    fontSize: 15,
    lineHeight: 23,
    textAlign: 'center',
    maxWidth: 300,
  },
  buttonContainer: {
    width: '100%',
    marginTop: 8,
  },
  tagline: {
    color: ACCENT,
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
});

export default EmptyState;
