import { getPokemonId, viewPort } from '../src/utils/generalUtils';
import { Dimensions } from 'react-native';

describe('generalUtils', () => {
  describe('getPokemonId', () => {
    it('extracts the Pokemon id from a PokeAPI URL', () => {
      expect(getPokemonId('https://pokeapi.co/api/v2/pokemon/25/')).toBe(25);
    });

    it('returns zero when the URL does not contain a valid Pokemon id', () => {
      expect(getPokemonId('https://pokeapi.co/api/v2/ability/25/')).toBe(0);
      expect(getPokemonId('invalid-url')).toBe(0);
    });
  });

  describe('viewPort', () => {
    it('scales a value using the shortest device dimension', () => {
      jest
        .spyOn(Dimensions, 'get')
        .mockReturnValue({ width: 412, height: 915, scale: 1, fontScale: 1 });

      expect(viewPort(24)).toBe(24);
      expect(viewPort(206)).toBe(206);
    });
  });
});
