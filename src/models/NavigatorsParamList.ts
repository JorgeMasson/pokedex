import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type StackParamList = {
  Main: undefined;
  PokemonDetailsScreen: undefined;
};

export type MainStackNavigationProp<T extends keyof StackParamList> =
  NativeStackNavigationProp<StackParamList, T>;
