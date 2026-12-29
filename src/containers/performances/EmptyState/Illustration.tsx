import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { ACCENT } from '@/src/constants/common/colors';

export const PerformanceEmptyIllustration = () => {
  return (
    <View style={styles.illustration}>
      <View style={styles.halo}>
        <View style={styles.innerHalo}>
          <Ionicons
            name="trophy"
            size={76}
            color={ACCENT}
            style={styles.trophy}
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
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },

  halo: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(32, 197, 181, 0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  innerHalo: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: 'rgba(32, 197, 181, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  trophy: {
    transform: [{ rotate: '-15deg' }],
  },

  sparkles: {
    position: 'absolute',
    top: 4,
    right: 12,
    transform: [{ rotate: '10deg' }],
  },

  flash: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    transform: [{ rotate: '15deg' }],
  },

  plusBadge: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#0F202B',
    borderWidth: 1,
    borderColor: '#526174',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '12deg' }],
  },
});
