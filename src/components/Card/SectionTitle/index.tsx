import { StyleSheet } from 'react-native';
import DefaultText from '../../DefaultText';

type CardSectionTitleProps = {
  title: string;
};

const CardSectionTitle = (props: CardSectionTitleProps) => {
  const { title } = props;

  return <DefaultText style={styles.title}>{title}</DefaultText>;
};

const styles = StyleSheet.create({
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 36,
  },
});

export default CardSectionTitle;
