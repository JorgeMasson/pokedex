import React, { FC } from 'react';
import { StyleSheet } from 'react-native';
import { HomeHeader, PokemonList } from '../../components/home';
import { Background } from '../../components/shared/Background';
import { MyTheme } from '../../models';

const HomeScreen: FC = () => (
  <Background
    statusBarColor={MyTheme.colors.primary}
    statusBarStyle="light-content"
    style={styles.background}
  >
    <HomeHeader />
    <PokemonList />
  </Background>
);

const styles = StyleSheet.create({
  background: {
    alignItems: 'stretch',
    backgroundColor: MyTheme.colors.background,
  },
});

export default HomeScreen;
