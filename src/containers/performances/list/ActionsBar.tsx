import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import LoadMoreButton from '@/src/components/Buttons/LoadMoreButton';
import PlusButton from '@/src/components/Buttons/PlusButton';

type ActionsBarProps = {
  loadMore: () => void;
  isLoadMoreDisabled: boolean;
  isFetchingNextPage: boolean;
  hasNextPage: boolean;
};

function ActionsBar(props: ActionsBarProps) {
  const { loadMore, isLoadMoreDisabled, isFetchingNextPage, hasNextPage } =
    props;
  const { t } = useTranslation();
  const { id: exerciseId } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  return (
    <View style={styles.actions}>
      {hasNextPage ? (
        <LoadMoreButton
          onPress={loadMore}
          disabled={isLoadMoreDisabled}
          isFetchingNextPage={isFetchingNextPage}
        />
      ) : (
        <View style={styles.loadMorePlaceholder} />
      )}
      <PlusButton
        onPress={() => {
          router.push({
            pathname: '/exercises/[id]/performances/create',
            params: { id: exerciseId },
          });
        }}
        accessibilityLabel={t('performance.add_new_button')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  actions: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 5,
    marginVertical: 16,
  },
  loadMorePlaceholder: {
    flex: 1,
  },
});

export default ActionsBar;
