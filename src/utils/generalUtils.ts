import { Dimensions } from 'react-native';
import { POKEMON_ID_PATTERN } from './constants';

export const viewPort = (size: number): number => {
  const { width, height } = Dimensions.get('window');

  const base = Math.min(width, height);

  return base * (size / 412);
};

export const getPokemonId = (url: string): number => {
  const match = url.match(POKEMON_ID_PATTERN);
  return match ? Number(match[1]) : 0;
};
