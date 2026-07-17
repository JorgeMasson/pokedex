import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { StackParamList } from '../models';
import { NavigationProp } from '../utils';

export const useCustomNavigation = <T extends keyof StackParamList>() => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProp<StackParamList, T>>();

  return {
    route,
    goBack: () => navigation.goBack(),
    navigateHandler: <RouteName extends keyof StackParamList>(
      screen: RouteName,
      params?: StackParamList[RouteName],
    ) => navigation.navigate({ name: screen, params } as never),
  };
};
