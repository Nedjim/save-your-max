import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { WHITE } from '@/src/constants/colors';
import { ScrollViewRef } from '@/src/types';
import Sets from './Sets';

type StepperProps = {
  sets: number[];
  activeSet: number;
  onSelectSet: (setNumber: number) => void;
  scrollRef: React.RefObject<ScrollViewRef | null>;
};

export default function Stepper(props: StepperProps) {
  const { sets, activeSet, onSelectSet, scrollRef } = props;
  const { t } = useTranslation();

  const [containerWidth, setContainerWidth] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);
  const [scrollX, setScrollX] = useState(0);

  const canScroll = contentWidth > containerWidth;

  return (
    <View style={styles.stepper}>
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
  stepper: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#263746',
    borderRadius: 16,
    backgroundColor: '#111D2A',
  },
  title: {
    color: WHITE,
    marginBottom: 16,
  },
  content: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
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
