import React, { memo, useCallback, useMemo } from 'react';
import { ListRenderItem, StyleSheet } from 'react-native';
import { AppList } from '../shared';
import { useCustomNavigation, usePokemonState } from '../../hooks';
import { viewPort, type PokemonListItem } from '../../utils';
import { PokemonCard } from './PokemonCard';
import { PokemonListState } from './PokemonListState';

const POKEMON_ITEM_LAYOUT = {
  itemLength: viewPort(210),
  separatorLength: viewPort(12),
  listStartOffset: viewPort(20),
  columns: 2,
};

export const PokemonList = memo(() => {
  const { navigateHandler } = useCustomNavigation();
  const {
    pokemonList,
    loadingGetPokemonList,
    errorGetPokemonList,
    loadPokemonList,
    loadNextPokemonPage,
    hasNextPokemonPage,
    fetchingNextPokemonPage,
    refreshingPokemonList,
  } = usePokemonState();

  const pagination = useMemo(
    () => ({
      hasNextPage: hasNextPokemonPage,
      isFetchingNextPage: fetchingNextPokemonPage,
      onLoadNextPage: loadNextPokemonPage,
    }),
    [
      fetchingNextPokemonPage,
      hasNextPokemonPage,
      loadNextPokemonPage,
    ],
  );

  const renderPokemon: ListRenderItem<PokemonListItem> = useCallback(
    ({ item }) => (
      <PokemonCard
        pokemon={item}
        onPress={() =>
          navigateHandler('PokemonDetailsScreen', {
            pokemonIdentifier: item.id,
          })
        }
      />
    ),
    [navigateHandler],
  );

  const keyExtractor = useCallback(
    (pokemon: PokemonListItem) => pokemon.id.toString(),
    [],
  );

  if (loadingGetPokemonList) {
    return <PokemonListState type="loading" />;
  }

  if (errorGetPokemonList) {
    return <PokemonListState type="error" onRetry={loadPokemonList} />;
  }

  if (!pokemonList.length) {
    return <PokemonListState type="empty" />;
  }

  return (
    <AppList
      data={pokemonList}
      keyExtractor={keyExtractor}
      renderItem={renderPokemon}
      numColumns={2}
      fixedItemLayout={POKEMON_ITEM_LAYOUT}
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      pagination={pagination}
      refreshing={refreshingPokemonList}
      onRefresh={loadPokemonList}
    />
  );
});

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: viewPort(16),
    paddingTop: viewPort(20),
    paddingBottom: viewPort(28),
  },
  row: {
    gap: viewPort(12),
    marginBottom: viewPort(12),
  },
});
