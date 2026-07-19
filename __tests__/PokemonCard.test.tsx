import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import '../src/translations/i18n';
import { PokemonCard } from '../src/components/home/PokemonCard';

const pokemon = {
  id: 25,
  name: 'pikachu',
  url: 'https://pokeapi.co/api/v2/pokemon/25/',
  image: 'https://images.example/25.png',
};

describe('PokemonCard', () => {
  it('renders the formatted number and Pokemon name', async () => {
    await render(<PokemonCard pokemon={pokemon} onPress={jest.fn()} />);

    expect(screen.getByText('#025')).toBeOnTheScreen();
    expect(screen.getByText('pikachu')).toBeOnTheScreen();
  });

  it('provides an accessible label and handles presses', async () => {
    const onPress = jest.fn();
    await render(<PokemonCard pokemon={pokemon} onPress={onPress} />);

    await fireEvent.press(
      screen.getByRole('button', {
        name: 'pikachu, Pokémon número 25',
      }),
    );

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
