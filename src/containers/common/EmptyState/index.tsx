import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { TEXT_MUTED, TEXT_PRIMARY } from '@/src/constants/common/colors';
import {
  EMPTY_CONTENT_ENTERING,
  EMPTY_ILLUSTRATION_ENTERING,
} from '@/src/constants/common/screen';

type EmptyStateProps = {
  title: string;
  description: string;
  Illustration: React.ComponentType;
  children: ReactNode;
};

const EmptyState = (props: EmptyStateProps) => {
  const { title, description, Illustration, children } = props;

  return (
    <View style={styles.container}>
      <Animated.View entering={EMPTY_ILLUSTRATION_ENTERING}>
        <Illustration />
      </Animated.View>

      <Animated.View entering={EMPTY_CONTENT_ENTERING} style={styles.content}>
        <Text style={styles.title}>{title}</Text>

        <Text style={styles.description}>{description}</Text>
      </Animated.View>
      {children}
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
});

export default EmptyState;
