import React, { memo, useCallback, useMemo } from 'react';
import { ListRenderItem, StyleSheet } from 'react-native';
import { AppList } from '../shared';
import { useCustomNavigation, usePokemonState } from '../../hooks';
import { POKEMON_ITEM_LAYOUT, type PokemonListItem } from '../../utils';
import { PokemonCard } from './PokemonCard';
import { PokemonListState } from './PokemonListState';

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
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 28,
  },
  row: {
    gap: 12,
    marginBottom: 12,
  },
});
