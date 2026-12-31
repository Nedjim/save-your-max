import dayjs from 'dayjs';
import { formatDuration } from 'patine-ui';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import { CONNECTOR, TEXT_SECONDARY } from '@/src/constants/common/colors';
import { YEAR_FORMAT } from '@/src/constants/common/date';
import { Performance } from '@/src/types/performances';

type CardMetadataProps = {
  date: string;
  sets: Performance['sets'];
  rest: number;
};

export default function CardMetadata(props: CardMetadataProps) {
  const { t } = useTranslation();
  const { date, sets, rest } = props;
  const formattedDate = dayjs(date);

  return (
    <View style={styles.metadata}>
      <Text style={styles.year}>{formattedDate.format(YEAR_FORMAT)}</Text>

      <Text style={styles.dot}>·</Text>

      <Text style={styles.metadataText}>
        {t('performances.card_sets_field', { count: sets.length })}
      </Text>

      {rest != null && (
        <>
          <Text style={styles.dot}>·</Text>
          <Text style={styles.metadataText}>Repos {formatDuration(rest)}</Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 5,
  },

  year: {
    fontSize: 11,
    color: TEXT_SECONDARY,
  },

  metadataText: {
    fontSize: 11,
    color: TEXT_SECONDARY,
  },

  dot: {
    fontSize: 11,
    color: CONNECTOR,
  },
});
