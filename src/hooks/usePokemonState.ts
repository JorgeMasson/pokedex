import {
  useGetPokemonByIdOrNameQuery,
  useGetPokemonListQuery,
} from '../services';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { DEFAULT_PAGE_SIZE, type UsePokemonStateParams } from '../utils';

export const usePokemonState = (params?: UsePokemonStateParams) => {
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
    skip: params?.skipPokemonList ?? false,
  });

  const pokemonList = pokemonListResponse?.results ?? [];
  const hasNextPokemonPage = Boolean(pokemonListResponse?.next);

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
    if (offset === initialOffset) {
      return refetchPokemonList();
    }

    setOffset(initialOffset);
  }, [initialOffset, offset, refetchPokemonList]);

  const {
    data: pokemon,
    isLoading: loadingGetPokemonByIdOrName,
    isFetching: fetchingGetPokemonByIdOrName,
    isError: errorGetPokemonByIdOrName,
    isSuccess: successGetPokemonByIdOrName,
    refetch: loadPokemonByIdOrName,
  } = useGetPokemonByIdOrNameQuery(params?.pokemonIdentifier!, {
    skip: params?.pokemonIdentifier === undefined,
  });

  return {
    pokemonList,
    pokemonListCount: pokemonListResponse?.count ?? 0,
    nextPokemonPage: pokemonListResponse?.next ?? null,
    previousPokemonPage: pokemonListResponse?.previous ?? null,
    loadingGetPokemonList,
    fetchingGetPokemonList,
    errorGetPokemonList: errorGetPokemonList && pokemonList.length === 0,
    errorGetNextPokemonPage:
      errorGetPokemonList && pokemonList.length > 0,
    successGetPokemonList,
    loadPokemonList,
    loadNextPokemonPage,
    hasNextPokemonPage,
    fetchingNextPokemonPage:
      fetchingGetPokemonList && offset > initialOffset,
    refreshingPokemonList:
      fetchingGetPokemonList && offset === initialOffset && !loadingGetPokemonList,
    pokemon,
    loadingGetPokemonByIdOrName,
    fetchingGetPokemonByIdOrName,
    errorGetPokemonByIdOrName,
    successGetPokemonByIdOrName,
    loadPokemonByIdOrName,
  };
};
