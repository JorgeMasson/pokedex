import { apiSlice } from '../store/slices';
import type {
  GetPokemonListParams,
  Pokemon,
  PokemonListApiResponse,
} from '../models';
import {
  DEFAULT_PAGE_SIZE,
  PokemonIdentifier,
  PokemonList,
  getPokemonId,
} from '../utils';
import { OFFICIAL_ARTWORK_URL } from '../lib';

const pokemonService = apiSlice.injectEndpoints({
  endpoints: builder => ({
    getPokemonList: builder.query<PokemonList, GetPokemonListParams | void>({
      query: params => ({
        url: 'pokemon',
        params: {
          limit: params?.limit ?? DEFAULT_PAGE_SIZE,
          offset: params?.offset ?? 0,
        },
      }),
      transformResponse: (response: PokemonListApiResponse): PokemonList => ({
        ...response,
        results: response.results.map(pokemon => {
          const id = getPokemonId(pokemon.url);

          return {
            ...pokemon,
            id,
            image: `${OFFICIAL_ARTWORK_URL}/${id}.png`,
          };
        }),
      }),
      providesTags: result =>
        result
          ? [
              ...result.results.map(({ id }) => ({
                type: 'Pokemon' as const,
                id,
              })),
              { type: 'Pokemon', id: 'LIST' },
            ]
          : [{ type: 'Pokemon', id: 'LIST' }],
    }),
    getPokemonByIdOrName: builder.query<Pokemon, PokemonIdentifier>({
      query: identifier => `pokemon/${encodeURIComponent(identifier)}`,
      providesTags: result =>
        result ? [{ type: 'Pokemon', id: result.id }] : [],
    }),
  }),
  overrideExisting: true,
});

export const { useGetPokemonByIdOrNameQuery, useGetPokemonListQuery } =
  pokemonService;
