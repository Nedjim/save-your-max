import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { Button } from 'react-native-paper';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import Divider from '@/src/components/Divider';
import { LIGHT_GREY, TURQUOISE } from '@/src/constants/common/colors';
import { AuthMode } from '@/src/types/auth';
import styles from './styles';

type EmailSentType = {
  setMode: (mode: AuthMode) => void;
  description: string;
};

function EmailSent(props: EmailSentType) {
  const { setMode, description } = props;
  const { t } = useTranslation();

  return (
    <Animated.View entering={FadeIn} exiting={FadeOut}>
      <Text style={styles.title}>{t('auth.email_sent_title')}</Text>

      <View style={styles.icon}>
        <Ionicons
          name="checkmark-circle"
          color={TURQUOISE}
          size={32}
          ariaHidden={true}
          style={styles.checkmarkIcon}
        />
      </View>

      <Text style={styles.description}>{description}</Text>
      <Divider />
      <Button
        buttonColor={LIGHT_GREY}
        onPress={() => setMode('signinRequest')}
        uppercase={false}
      >
        {t('actions.cancel')}
      </Button>
    </Animated.View>
  );
}

export default EmailSent;
