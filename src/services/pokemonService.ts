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
      serializeQueryArgs: ({ endpointName, queryArgs }) =>
        `${endpointName}-${queryArgs?.limit ?? DEFAULT_PAGE_SIZE}`,
      merge: (currentCache, newPage, { arg }) => {
        if ((arg?.offset ?? 0) === 0) {
          return newPage;
        }

        const cachedIds = new Set(
          currentCache.results.map(pokemon => pokemon.id),
        );
        const newPokemon = newPage.results.filter(
          pokemon => !cachedIds.has(pokemon.id),
        );

        currentCache.results.push(...newPokemon);
        currentCache.count = newPage.count;
        currentCache.next = newPage.next;
        currentCache.previous = newPage.previous;
      },
      forceRefetch: ({ currentArg, previousArg }) =>
        currentArg?.offset !== previousArg?.offset ||
        currentArg?.limit !== previousArg?.limit,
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
