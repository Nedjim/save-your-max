import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import TopNavigation from '@/src/components/Navigation/TopNavigation';
import {
  CHILD_SCREEN_OPTIONS,
  DEFAULT_SCREEN_OPTIONS,
} from '@/src/constants/common/screen';

export const unstable_settings = {
  anchor: 'index',
};

export default function ExercisesLayout() {
  const { t } = useTranslation();

  return (
    <Stack
      screenOptions={{
        ...DEFAULT_SCREEN_OPTIONS,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          ...CHILD_SCREEN_OPTIONS,
          title: t('exercises.navigation_title'),
        }}
      />

      <Stack.Screen
        name="create"
        options={{
          ...CHILD_SCREEN_OPTIONS,
          header: ({ navigation }) => (
            <TopNavigation
              title={t('exercises.navigation_title')}
              showBack={navigation.canGoBack()}
              onBack={() => navigation.goBack()}
            />
          ),
        }}
      />

      <Stack.Screen
        name="[id]"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}
