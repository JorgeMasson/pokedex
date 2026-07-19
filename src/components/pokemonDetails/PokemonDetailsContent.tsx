import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { usePokemonState } from '../../hooks';
import { viewPort, type PokemonDetailsContentProps } from '../../utils';
import { PokemonListState } from '../home';
import { PokemonDetailsView } from './PokemonDetailsView';
import { PokemonBackButton } from './PokemonBackButton';

export const PokemonDetailsContent = memo<PokemonDetailsContentProps>(
  ({ pokemonIdentifier, onBack }) => {
    const { top } = useSafeAreaInsets();
    const {
      pokemon,
      loadingGetPokemonByIdOrName,
      errorGetPokemonByIdOrName,
      loadPokemonByIdOrName,
    } = usePokemonState({ pokemonIdentifier, skipPokemonList: true });

    if (loadingGetPokemonByIdOrName) {
      return (
        <View style={styles.stateContainer}>
          <PokemonBackButton onPress={onBack} top={top + viewPort(14)} />
          <PokemonListState type="loading" />
        </View>
      );
    }

    if (errorGetPokemonByIdOrName || !pokemon) {
      return (
        <View style={styles.stateContainer}>
          <PokemonBackButton onPress={onBack} top={top + viewPort(14)} />
          <PokemonListState type="error" onRetry={loadPokemonByIdOrName} />
        </View>
      );
    }

    return <PokemonDetailsView pokemon={pokemon} onBack={onBack} />;
  },
);

const styles = StyleSheet.create({
  stateContainer: {
    flex: 1,
  },
});
