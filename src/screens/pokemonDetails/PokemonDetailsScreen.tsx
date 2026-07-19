import React, { FC } from 'react';
import { StyleSheet } from 'react-native';
import { PokemonDetailsContent } from '../../components/pokemonDetails';
import { Background } from '../../components/shared';
import { useCustomNavigation } from '../../hooks';
import { MyTheme } from '../../models';

const PokemonDetailsScreen: FC = () => {
  const { route, goBack } = useCustomNavigation<'PokemonDetailsScreen'>();
  const pokemonIdentifier = route?.params?.pokemonIdentifier;

  return (
    <Background
      statusBarColor={MyTheme.colors.primary}
      statusBarStyle="light-content"
      style={styles.background}
    >
      <PokemonDetailsContent
        pokemonIdentifier={pokemonIdentifier}
        onBack={goBack}
      />
    </Background>
  );
};

const styles = StyleSheet.create({
  background: {
    alignItems: 'stretch',
    backgroundColor: MyTheme.colors.background,
  },
});

export default PokemonDetailsScreen;
