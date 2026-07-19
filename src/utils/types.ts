import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  NamedApiResource,
  PokemonListApiResponse,
  StackParamList,
} from '../models';
import { StyleProp, ViewStyle } from 'react-native';

export type NavigationProp = NativeStackNavigationProp<StackParamList>;

export type StyleProps = {
  style?: StyleProp<ViewStyle>;
};

export type BackgroundProps = StyleProps & {
  bottomInsets?: boolean;
};

export type PokemonIdentifier = number | string;

export type PokemonType = {
  slot: number;
  type: NamedApiResource;
};

export type PokemonStat = {
  base_stat: number;
  effort: number;
  stat: NamedApiResource;
};

export type PokemonListItem = NamedApiResource & {
  id: number;
  image: string;
};

export type PokemonList = Omit<PokemonListApiResponse, 'results'> & {
  results: PokemonListItem[];
};
