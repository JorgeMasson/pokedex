import { PokemonStat, PokemonType } from '../utils';

export type NamedApiResource = {
  name: string;
  url: string;
};

export interface PokemonListApiResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: NamedApiResource[];
}

export interface PokemonAbility {
  ability: NamedApiResource;
  is_hidden: boolean;
  slot: number;
}

export interface PokemonSprites {
  back_default: string | null;
  back_shiny: string | null;
  front_default: string | null;
  front_shiny: string | null;
  other?: {
    'official-artwork'?: {
      front_default: string | null;
      front_shiny: string | null;
    };
  };
}

export interface Pokemon {
  abilities: PokemonAbility[];
  base_experience: number | null;
  height: number;
  id: number;
  name: string;
  sprites: PokemonSprites;
  stats: PokemonStat[];
  types: PokemonType[];
  weight: number;
}

export interface GetPokemonListParams {
  limit?: number;
  offset?: number;
}
