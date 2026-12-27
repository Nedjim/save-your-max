import { useRouter } from 'expo-router';
import { Controller, Path, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { Button } from 'react-native-paper';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import * as z from 'zod';
import Divider from '@/src/components/Divider';
import FormErrors from '@/src/components/Form/Errors';
import Input, { TextContentType } from '@/src/components/Input';
import { LIGHT_GREY, TURQUOISE, WHITE } from '@/src/constants/common/colors';
import { useSignInUser } from '@/src/hooks/auth';
import { signinSchema } from '@/src/schemas/auth/signin.schema';
import { AuthMode } from '@/src/types/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import styles from '../styles';

type SigninFormProps = {
  setMode: (mode: AuthMode) => void;
};

type SigninFormValues = z.infer<typeof signinSchema>;

type SigninFormFieldType = {
  name: Path<SigninFormValues>;
  textContentType: TextContentType;
  secureTextEntry: boolean;
};

const SIGNIN_FIELDS: SigninFormFieldType[] = [
  {
    name: 'email',
    textContentType: 'emailAddress',
    secureTextEntry: false,
  },
  {
    name: 'password',
    textContentType: 'password',
    secureTextEntry: true,
  },
];

const SigninForm = (props: SigninFormProps) => {
  const { setMode } = props;

  const router = useRouter();
  const { t } = useTranslation();
  const { mutateAsync: signinUserMutation, isPending } = useSignInUser();
  const { control, handleSubmit, setError, reset } = useForm({
    resolver: zodResolver(signinSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: SigninFormValues) => {
    try {
      await signinUserMutation(data);
      reset();
      router.replace('/exercises');
    } catch (error) {
      if (error instanceof Error) {
        setError('root', {
          type: 'server',
          message: error.message,
        });
      }
    }
  };

  return (
    <Animated.View entering={FadeIn} exiting={FadeOut}>
      <Text style={styles.title}>{t('auth.signin_title')}</Text>
      <Text style={styles.description}>{t('auth.signin_description')}</Text>

      <FormErrors control={control} />

      <View style={styles.fields}>
        {SIGNIN_FIELDS.map((field) => {
          const { name, textContentType, secureTextEntry } = field;

          return (
            <Controller
              key={name}
              control={control}
              name={name}
              render={({ field: { value, onChange } }) => (
                <Input
                  id={name}
                  placeholder={t(`auth.field_${name}`)}
                  value={value}
                  onChange={onChange}
                  secureTextEntry={secureTextEntry}
                  textContentType={textContentType}
                />
              )}
            />
          );
        })}
      </View>

      <Button uppercase={false} onPress={() => setMode('resetPasswordRequest')}>
        {t('auth.forgot_password')}
      </Button>

      <View style={styles.actions}>
        <Button
          onPress={() => handleSubmit(onSubmit)()}
          style={{ backgroundColor: TURQUOISE }}
          labelStyle={{ color: WHITE }}
          uppercase={false}
          loading={isPending}
          disabled={isPending}
        >
          {t('auth.signin_title')}
        </Button>
        <Divider />
        <Button
          buttonColor={LIGHT_GREY}
          onPress={() => setMode('signupRequest')}
          uppercase={false}
        >
          {t('auth.signup_title')}
        </Button>
      </View>
    </Animated.View>
  );
};

export default SigninForm;
