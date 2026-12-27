import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { WHITE } from '@/src/constants/common/colors';
import { ScrollViewRef } from '@/src/types/common/ui';
import Sets from './Sets';

type SetsStepperProps = {
  sets: number[];
  activeSet: number;
  onSelectSet: (setNumber: number) => void;
  scrollRef: React.RefObject<ScrollViewRef | null>;
};

export default function SetsStepper(props: SetsStepperProps) {
  const { sets, activeSet, onSelectSet, scrollRef } = props;
  const { t } = useTranslation();

  const [containerWidth, setContainerWidth] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);
  const [scrollX, setScrollX] = useState(0);

  const canScroll = contentWidth > containerWidth;

  return (
    <View>
      <Text style={styles.title}>{t('performances.set_stepper_title')}</Text>
      <View style={styles.content}>
        <Pressable style={[styles.chevron, canScroll && styles.visible]}>
          <Ionicons name="chevron-back" size={18} color={WHITE} />
        </Pressable>
        <Sets
          sets={sets}
          scrollRef={scrollRef}
          activeSet={activeSet}
          containerWidth={containerWidth}
          onSelectSet={onSelectSet}
          setContainerWidth={setContainerWidth}
          setContentWidth={setContentWidth}
          setScrollX={setScrollX}
          scrollX={scrollX}
        />
        <Pressable style={[styles.chevron, canScroll && styles.visible]}>
          <Ionicons name="chevron-forward" size={18} color={WHITE} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    color: WHITE,
    marginBottom: 16,
  },
  content: {
    display: 'flex',
    flexDirection: 'row',
    gap: 16,
  },
  chevron: {
    width: 16,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0,
  },
  visible: {
    opacity: 1,
  },
});
