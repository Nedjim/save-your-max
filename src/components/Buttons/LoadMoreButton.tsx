import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text } from 'react-native';
import { TURQUOISE } from '@/src/constants/common/colors';

type LoadMoreButtonType = {
  onPress: () => void;
  disabled: boolean;
  isFetchingNextPage: boolean;
};

function LoadMoreButton(props: LoadMoreButtonType) {
  const { onPress, disabled, isFetchingNextPage } = props;
  const { t } = useTranslation();

  const textContent = t(
    isFetchingNextPage ? 'states.loading' : 'actions.loadMore',
  );

  return (
    <Pressable
      style={styles.loadMoreButton}
      onPress={onPress}
      accessibilityLabel={textContent}
      disabled={disabled}
    >
      <Text style={styles.text}>{textContent}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  loadMoreButton: {
    flex: 1,
    padding: 8,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    verticalAlign: 'middle',
    borderColor: TURQUOISE,
  },
  text: {
    color: TURQUOISE,
  },
});

export default LoadMoreButton;
