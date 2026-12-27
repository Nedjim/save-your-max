import { Ionicons } from '@expo/vector-icons';
import i18next from 'i18next';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import DefaultText from '@/src/components/DefaultText';
import { MUTED } from '@/src/constants/common/colors';
import { Performance } from '@/src/types/performances';

const formatLastUpdate = (date: string) => {
  return new Intl.DateTimeFormat(i18next.language, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
};

type LastUpdateProps = {
  date: Performance['updatedAt'];
};

export default function LastUpdate(props: LastUpdateProps) {
  const { date } = props;
  const { t } = useTranslation();

  return (
    <View style={styles.lastUpdate}>
      <Ionicons name="time-outline" size={14} color={MUTED} />

      <DefaultText style={styles.lastUpdateText}>
        {t('performances.detail_last_update', {
          date: formatLastUpdate(date),
        })}
      </DefaultText>
    </View>
  );
}

const styles = StyleSheet.create({
  lastUpdate: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 6,
    marginTop: 12,
    paddingHorizontal: 4,
  },

  lastUpdateText: {
    color: MUTED,
    fontSize: 12,
    fontWeight: '400',
  },
});
