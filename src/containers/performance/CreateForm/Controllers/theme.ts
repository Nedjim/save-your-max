import { StyleSheet } from 'react-native';
import { TURQUOISE, WHITE } from '@/src/constants/common/colors';

export const performanceColors = {
  card: '#0E202A',
  activeCard: '#0C242C',
  input: '#10232B',
  panel: '#091B24',
  border: '#243744',
  activeBorder: '#147D79',
  muted: '#8492A6',
  text: WHITE,
  primary: TURQUOISE,
};

export const sharedStyles = StyleSheet.create({
  card: {
    backgroundColor: performanceColors.card,
    borderColor: performanceColors.border,
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: performanceColors.border,
    backgroundColor: performanceColors.input,
    borderRadius: 12,
    paddingHorizontal: 10,
    color: performanceColors.text,
    fontSize: 16,
    fontVariant: ['tabular-nums'],
  },
  title: { color: performanceColors.text, fontSize: 16, fontWeight: '600' },
  label: { color: performanceColors.text, fontSize: 13, textAlign: 'center' },
  muted: { color: performanceColors.muted, fontSize: 13 },
});
