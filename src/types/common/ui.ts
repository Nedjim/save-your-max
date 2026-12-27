import { ScrollView } from 'react-native';

export type ScrollViewRef =
  NonNullable<React.ComponentProps<typeof ScrollView>['ref']> extends React.Ref<
    infer T
  >
    ? T
    : never;
