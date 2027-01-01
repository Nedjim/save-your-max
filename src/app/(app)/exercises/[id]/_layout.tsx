import dayjs from 'dayjs';
import { router, Stack, useLocalSearchParams, useSegments } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Link } from '@/src/components/Navigation/Breadcrumb';
import TopNavigation from '@/src/components/Navigation/TopNavigation';
import { DATE_FORMAT } from '@/src/constants/common/date';
import { DEFAULT_SCREEN_OPTIONS } from '@/src/constants/common/screen';
import { useExercise } from '@/src/hooks/exercises';
import { usePerformance } from '@/src/hooks/performances';

export default function ExerciseLayout() {
  const { t } = useTranslation();
  const segments = useSegments();

  const { id, performanceId } = useLocalSearchParams<{
    id: string;
    performanceId: string;
  }>();

  const { data: exercise } = useExercise(id);
  const { data: performance } = usePerformance(id, performanceId);

  const isCreate = segments.some((segment) => segment === 'create');
  const isEdit = segments.some((segment) => segment === 'edit');

  const exerciseTitle = exercise?.title ?? '';

  let title = exerciseTitle;

  const links: Link[] = [
    {
      label: t('exercises.navigation_title'),
      onPress: () => router.dismissTo('/exercises'),
    },
    {
      label: exerciseTitle,
    },
  ];

  if (isEdit) {
    title = t('performances.route_edit_title');
  }

  if (isCreate) {
    title = t('performances.route_add_new_title');
  }

  if (performanceId) {
    links[1] = {
      label: exerciseTitle,
      onPress: () =>
        router.dismissTo({
          pathname: '/exercises/[id]',
          params: { id },
        }),
    };

    if (performance?.date) {
      title = dayjs(performance.date).format(DATE_FORMAT);
    }

    if (isEdit) {
      title = t('performances.route_edit_title');
    }

    links.push({
      label: title,
    });
  }

  return (
    <Stack
      screenOptions={{
        ...DEFAULT_SCREEN_OPTIONS,
        header: ({ navigation }) => (
          <TopNavigation
            title={title}
            showBack={navigation.canGoBack()}
            onBack={() => navigation.goBack()}
            links={links}
          />
        ),
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="performance" />
      <Stack.Screen name="edit" />
    </Stack>
  );
}
