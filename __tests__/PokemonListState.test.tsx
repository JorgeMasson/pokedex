import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import '../src/translations/i18n';
import { PokemonListState } from '../src/components/home/PokemonListState';

describe('PokemonListState', () => {
  it('exposes an accessible progress indicator while loading', async () => {
    await render(<PokemonListState type="loading" />);

    expect(screen.getByRole('progressbar')).toBeOnTheScreen();
    expect(screen.getByText('Buscando Pokémon...')).toBeOnTheScreen();
  });

  it('shows the error state and invokes the retry callback', async () => {
    const onRetry = jest.fn();
    await render(<PokemonListState type="error" onRetry={onRetry} />);

    await fireEvent.press(
      screen.getByRole('button', { name: 'Reintentar' }),
    );

    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(screen.getByText('No pudimos cargar la Pokédex')).toBeOnTheScreen();
  });

  it('does not render a retry button for an empty result', async () => {
    await render(<PokemonListState type="empty" />);

    expect(screen.getByText('No hay Pokémon disponibles')).toBeOnTheScreen();
    expect(screen.queryByRole('button')).toBeNull();
  });
});
