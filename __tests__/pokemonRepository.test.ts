import { database, executeQuery } from '../src/database';
import { pokemonRepository } from '../src/repositories/pokemonRepository';
import type { Pokemon } from '../src/models';
import type { PokemonList } from '../src/utils';

jest.mock('../src/database', () => ({
  database: {
    executeAsync: jest.fn(),
    transaction: jest.fn(),
  },
  executeQuery: jest.fn(),
}));

const mockedExecuteQuery = jest.mocked(executeQuery);
const mockedDatabase = jest.mocked(database);

const pokemonList: PokemonList = {
  count: 2,
  next: 'https://pokeapi.co/api/v2/pokemon?offset=2&limit=2',
  previous: null,
  results: [
    {
      id: 1,
      name: 'bulbasaur',
      url: 'https://pokeapi.co/api/v2/pokemon/1/',
      image: 'https://images.example/1.png',
    },
    {
      id: 2,
      name: 'ivysaur',
      url: 'https://pokeapi.co/api/v2/pokemon/2/',
      image: 'https://images.example/2.png',
    },
  ],
};

const pokemonDetail: Pokemon = {
  abilities: [],
  base_experience: 64,
  height: 7,
  id: 1,
  name: 'bulbasaur',
  sprites: {
    back_default: null,
    back_shiny: null,
    front_default: null,
    front_shiny: null,
  },
  stats: [],
  types: [],
  weight: 69,
};

describe('pokemonRepository', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns null when no cached list metadata exists', async () => {
    mockedExecuteQuery.mockResolvedValueOnce([]);

    await expect(pokemonRepository.getList()).resolves.toBeNull();
    expect(mockedExecuteQuery).toHaveBeenCalledTimes(1);
  });

  it('rebuilds the cached list from metadata and ordered rows', async () => {
    mockedExecuteQuery
      .mockResolvedValueOnce([
        {
          count: pokemonList.count,
          next: pokemonList.next,
          previous: pokemonList.previous,
        },
      ])
      .mockResolvedValueOnce(pokemonList.results);

    await expect(pokemonRepository.getList()).resolves.toEqual(pokemonList);
    expect(mockedExecuteQuery.mock.calls[1][0]).toContain(
      'ORDER BY position ASC',
    );
  });

  it('saves the list and its metadata in one transaction', async () => {
    const executeAsync = jest.fn().mockResolvedValue({});
    mockedDatabase.transaction.mockImplementation(async callback =>
      callback({ executeAsync } as never),
    );

    await pokemonRepository.saveList(pokemonList);

    expect(mockedDatabase.transaction).toHaveBeenCalledTimes(1);
    expect(executeAsync).toHaveBeenCalledTimes(4);
    expect(executeAsync.mock.calls[0][0]).toBe('DELETE FROM pokemon_list');
    expect(executeAsync.mock.calls[1][1]).toEqual(
      expect.arrayContaining([1, 'bulbasaur', 0]),
    );
    expect(executeAsync.mock.calls[3][1]).toEqual(
      expect.arrayContaining([2, pokemonList.next, null]),
    );
  });

  it('loads a detail by numeric id and parses its JSON payload', async () => {
    mockedExecuteQuery.mockResolvedValueOnce([
      { payload_json: JSON.stringify(pokemonDetail) },
    ]);

    await expect(pokemonRepository.getDetail(1)).resolves.toEqual(pokemonDetail);
    expect(mockedExecuteQuery.mock.calls[0][0]).toContain('WHERE id = ?');
    expect(mockedExecuteQuery.mock.calls[0][1]).toEqual([1]);
  });

  it('loads a detail by name using a case-insensitive query', async () => {
    mockedExecuteQuery.mockResolvedValueOnce([
      { payload_json: JSON.stringify(pokemonDetail) },
    ]);

    await pokemonRepository.getDetail('Bulbasaur');

    expect(mockedExecuteQuery.mock.calls[0][0]).toContain('LOWER(name)');
    expect(mockedExecuteQuery.mock.calls[0][1]).toEqual(['Bulbasaur']);
  });

  it('returns null for a missing or corrupted detail', async () => {
    mockedExecuteQuery.mockResolvedValueOnce([]);
    await expect(pokemonRepository.getDetail(1)).resolves.toBeNull();

    mockedExecuteQuery.mockResolvedValueOnce([{ payload_json: '{invalid' }]);
    await expect(pokemonRepository.getDetail(1)).resolves.toBeNull();
  });

  it('upserts a serialized Pokemon detail', async () => {
    mockedDatabase.executeAsync.mockResolvedValue({} as never);

    await pokemonRepository.saveDetail(pokemonDetail);

    expect(mockedDatabase.executeAsync).toHaveBeenCalledWith(
      expect.stringContaining('INSERT OR REPLACE INTO pokemon_details'),
      expect.arrayContaining([
        pokemonDetail.id,
        pokemonDetail.name,
        JSON.stringify(pokemonDetail),
      ]),
    );
  });
});
