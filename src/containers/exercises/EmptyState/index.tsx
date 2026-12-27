import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import AddMoreButton from '@/src/components/Buttons/AddMoreButton';
import {
  ACCENT,
  CONNECTOR,
  SURFACE_DARK,
  TEXT_MUTED,
  TEXT_PRIMARY,
} from '@/src/constants/common/colors';

export default function ExercisesEmptyState() {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.illustration}>
        <View style={styles.halo}>
          <View style={styles.innerHalo}>
            <Ionicons
              name="barbell"
              size={76}
              color={ACCENT}
              style={styles.barbell}
            />
          </View>
        </View>

        <Ionicons
          name="sparkles"
          size={26}
          color={ACCENT}
          style={styles.sparkles}
        />

        <Ionicons name="flash" size={22} color={ACCENT} style={styles.flash} />

        <View style={styles.plusBadge}>
          <Ionicons name="add" size={22} color={ACCENT} />
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{t('exercises.empty_title')}</Text>

        <Text style={styles.description}>
          {t('exercises.empty_description')}
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <AddMoreButton
          label={t('exercises.add_first')}
          onPress={() => router.push('/exercises/create')}
        />
      </View>

      <Text style={styles.tagline}>{t('exercises.empty_tagline')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
    gap: 24,
  },
  illustration: {
    width: 200,
    height: 190,
    alignItems: 'center',
    justifyContent: 'center',
  },
  halo: {
    width: 156,
    height: 156,
    borderRadius: 78,
    backgroundColor: 'rgba(32, 197, 181, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerHalo: {
    width: 122,
    height: 122,
    borderRadius: 61,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: 'rgba(32, 197, 181, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  barbell: {
    transform: [{ rotate: '-20deg' }],
  },
  sparkles: {
    position: 'absolute',
    top: 16,
    right: 24,
  },
  flash: {
    position: 'absolute',
    bottom: 25,
    left: 18,
    transform: [{ rotate: '15deg' }],
  },
  plusBadge: {
    position: 'absolute',
    bottom: 20,
    right: 25,
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: SURFACE_DARK,
    borderWidth: 1,
    borderColor: CONNECTOR,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '10deg' }],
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
