import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import CreatePerformanceModal from './Modals/CreateModal';
import AddMoreButton from '@/src/components/Buttons/AddMoreButton';
import LoadMoreButton from '@/src/components/Buttons/LoadMoreButton';

type ActionsBarProps = {
  loadMore: () => void;
  isLoadMoreDisabled: boolean;
  isFetchingNextPage: boolean;
  hasNextPage: boolean;
  refetch: () => void;
};

function ActionsBar(props: ActionsBarProps) {
  const {
    loadMore,
    isLoadMoreDisabled,
    isFetchingNextPage,
    hasNextPage,
    refetch,
  } = props;
  const { t } = useTranslation();

  const [createPerformance, setCreatePerformance] = useState(false);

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
      <AddMoreButton
        onPress={() => {
          setCreatePerformance(true);
        }}
        accessibilityLabel={t('performance.addNewButton')}
      />
      {createPerformance && (
        <CreatePerformanceModal
          refetch={refetch}
          onClose={() => {
            setCreatePerformance(false);
          }}
        />
      )}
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
