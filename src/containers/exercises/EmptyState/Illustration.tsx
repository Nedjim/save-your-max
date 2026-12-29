import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { ACCENT, CONNECTOR, SURFACE_DARK } from '@/src/constants/common/colors';

const ExerciseEmptyIllustration = () => {
  return (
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
  );
};

const styles = StyleSheet.create({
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
});

export default ExerciseEmptyIllustration;
