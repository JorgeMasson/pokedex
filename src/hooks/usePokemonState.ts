import {
  useGetPokemonByIdOrNameQuery,
  useGetPokemonListQuery,
} from '../services';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Pokemon } from '../models';
import { pokemonRepository } from '../repositories';
import {
  DEFAULT_PAGE_SIZE,
  POKEMON_LIST_CACHE_KEY,
  type PokemonList,
  type UsePokemonStateParams,
} from '../utils';
import { useConnectionState } from './useConnectionState';
import { useOfflineQuery } from './useOfflineQuery';

const EMPTY_POKEMON_LIST: PokemonList = {
  count: 0,
  next: null,
  previous: null,
  results: [],
};

const hasPokemonListData = (data: PokemonList) => data.results.length > 0;
const hasPokemonData = (data: Pokemon | undefined) => Boolean(data?.id);

export const usePokemonState = (params?: UsePokemonStateParams) => {
  const { isConnected } = useConnectionState();
  const pageSize = params?.getPokemonListParams?.limit ?? DEFAULT_PAGE_SIZE;
  const initialOffset = params?.getPokemonListParams?.offset ?? 0;
  const [offset, setOffset] = useState(initialOffset);
  const pokemonListParams = useMemo(
    () => ({ limit: pageSize, offset }),
    [offset, pageSize],
  );

  useEffect(() => {
    setOffset(initialOffset);
  }, [initialOffset, pageSize]);

  const {
    data: pokemonListResponse,
    isLoading: loadingGetPokemonList,
    isFetching: fetchingGetPokemonList,
    isError: errorGetPokemonList,
    isSuccess: successGetPokemonList,
    refetch: refetchPokemonList,
  } = useGetPokemonListQuery(pokemonListParams, {
    skip: (params?.skipPokemonList ?? false) || isConnected === false,
  });

  const {
    data: resolvedPokemonList,
    hasOfflineData: hasOfflinePokemonList,
    localLoaded: localPokemonListLoaded,
  } = useOfflineQuery({
    cacheKey: POKEMON_LIST_CACHE_KEY,
    remoteData: pokemonListResponse ?? EMPTY_POKEMON_LIST,
    fallbackData: EMPTY_POKEMON_LIST,
    hasData: hasPokemonListData,
    loadLocal: pokemonRepository.getList,
    persistRemote: pokemonRepository.saveList,
  });

  const pokemonList = resolvedPokemonList.results;
  const hasNextPokemonPage =
    isConnected !== false && Boolean(resolvedPokemonList.next);

  const loadNextPokemonPage = useCallback(() => {
    if (fetchingGetPokemonList || !hasNextPokemonPage) {
      return;
    }

    if (errorGetPokemonList && pokemonList.length > 0) {
      return refetchPokemonList();
    }

    setOffset(currentOffset => currentOffset + pageSize);
  }, [
    errorGetPokemonList,
    fetchingGetPokemonList,
    hasNextPokemonPage,
    pageSize,
    pokemonList.length,
    refetchPokemonList,
  ]);

  const loadPokemonList = useCallback(() => {
    if (isConnected === false) {
      return;
    }

    if (offset === initialOffset) {
      return refetchPokemonList();
    }

    setOffset(initialOffset);
  }, [initialOffset, isConnected, offset, refetchPokemonList]);

  const {
    data: pokemon,
    isLoading: loadingGetPokemonByIdOrName,
    isFetching: fetchingGetPokemonByIdOrName,
    isError: errorGetPokemonByIdOrName,
    isSuccess: successGetPokemonByIdOrName,
    refetch: loadPokemonByIdOrName,
  } = useGetPokemonByIdOrNameQuery(params?.pokemonIdentifier!, {
    skip:
      params?.pokemonIdentifier === undefined || isConnected === false,
  });

  const loadCachedPokemon = useCallback(
    () =>
      params?.pokemonIdentifier === undefined
        ? Promise.resolve(null)
        : pokemonRepository.getDetail(params.pokemonIdentifier),
    [params?.pokemonIdentifier],
  );

  const persistPokemonDetail = useCallback(
    async (data: Pokemon | undefined) => {
      if (data) {
        await pokemonRepository.saveDetail(data);
      }
    },
    [],
  );

  const {
    data: resolvedPokemon,
    hasOfflineData: hasOfflinePokemon,
    localLoaded: localPokemonLoaded,
  } = useOfflineQuery<Pokemon | undefined>({
    cacheKey: `pokemon:detail:${params?.pokemonIdentifier ?? 'none'}`,
    remoteData: pokemon,
    fallbackData: undefined,
    hasData: hasPokemonData,
    loadLocal: loadCachedPokemon,
    persistRemote: persistPokemonDetail,
  });

  const reloadPokemonByIdOrName = useCallback(() => {
    if (isConnected === false || params?.pokemonIdentifier === undefined) {
      return;
    }

    return loadPokemonByIdOrName();
  }, [isConnected, loadPokemonByIdOrName, params?.pokemonIdentifier]);

  return {
    pokemonList,
    pokemonListCount: resolvedPokemonList.count,
    nextPokemonPage: resolvedPokemonList.next,
    previousPokemonPage: resolvedPokemonList.previous,
    loadingGetPokemonList:
      (loadingGetPokemonList || !localPokemonListLoaded) &&
      !hasOfflinePokemonList,
    fetchingGetPokemonList,
    errorGetPokemonList:
      errorGetPokemonList && !hasOfflinePokemonList && pokemonList.length === 0,
    errorGetNextPokemonPage:
      errorGetPokemonList && pokemonList.length > 0,
    successGetPokemonList: successGetPokemonList || hasOfflinePokemonList,
    hasOfflinePokemonList,
    loadPokemonList,
    loadNextPokemonPage,
    hasNextPokemonPage,
    fetchingNextPokemonPage:
      fetchingGetPokemonList && offset > initialOffset,
    refreshingPokemonList:
      fetchingGetPokemonList && offset === initialOffset && !loadingGetPokemonList,
    pokemon: resolvedPokemon,
    loadingGetPokemonByIdOrName:
      (loadingGetPokemonByIdOrName || !localPokemonLoaded) &&
      !hasOfflinePokemon,
    fetchingGetPokemonByIdOrName,
    errorGetPokemonByIdOrName:
      errorGetPokemonByIdOrName && !hasOfflinePokemon,
    successGetPokemonByIdOrName:
      successGetPokemonByIdOrName || hasOfflinePokemon,
    hasOfflinePokemon,
    loadPokemonByIdOrName: reloadPokemonByIdOrName,
    isConnected,
  };
};
