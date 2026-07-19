import type { Pokemon } from '../models';
import { database, executeQuery } from '../database';
import {
  type PokemonDetailRow,
  type PokemonIdentifier,
  type PokemonList,
  type PokemonListMetadataRow,
  type PokemonListRow,
} from '../utils';

export const pokemonRepository = {
  async getList(): Promise<PokemonList | null> {
    const [metadata] = await executeQuery<PokemonListMetadataRow>(
      'SELECT count, next, previous FROM pokemon_list_metadata WHERE cache_id = 1 LIMIT 1',
    );

    if (!metadata) {
      return null;
    }

    const rows = await executeQuery<PokemonListRow>(
      'SELECT id, name, url, image FROM pokemon_list ORDER BY position ASC',
    );

    return {
      count: metadata.count,
      next: metadata.next,
      previous: metadata.previous,
      results: rows,
    };
  },

  async saveList(pokemonList: PokemonList) {
    const savedAt = new Date().toISOString();

    await database.transaction(async transaction => {
      await transaction.executeAsync('DELETE FROM pokemon_list');

      for (const [position, pokemon] of pokemonList.results.entries()) {
        await transaction.executeAsync(
          `INSERT INTO pokemon_list
            (id, name, url, image, position, updated_at_local)
           VALUES (?, ?, ?, ?, ?, ?)`,
          [pokemon.id, pokemon.name, pokemon.url, pokemon.image, position, savedAt],
        );
      }

      await transaction.executeAsync(
        `INSERT OR REPLACE INTO pokemon_list_metadata
          (cache_id, count, next, previous, updated_at_local)
         VALUES (1, ?, ?, ?, ?)`,
        [pokemonList.count, pokemonList.next, pokemonList.previous, savedAt],
      );
    });
  },

  async getDetail(identifier: PokemonIdentifier): Promise<Pokemon | null> {
    const isNumericIdentifier = Number.isInteger(Number(identifier));
    const rows = await executeQuery<PokemonDetailRow>(
      isNumericIdentifier
        ? 'SELECT payload_json FROM pokemon_details WHERE id = ? LIMIT 1'
        : 'SELECT payload_json FROM pokemon_details WHERE LOWER(name) = LOWER(?) LIMIT 1',
      [isNumericIdentifier ? Number(identifier) : identifier.toString()],
    );

    if (!rows[0]) {
      return null;
    }

    try {
      return JSON.parse(rows[0].payload_json) as Pokemon;
    } catch {
      return null;
    }
  },

  async saveDetail(pokemon: Pokemon) {
    await database.executeAsync(
      `INSERT OR REPLACE INTO pokemon_details
        (id, name, payload_json, updated_at_local)
       VALUES (?, ?, ?, ?)`,
      [pokemon.id, pokemon.name, JSON.stringify(pokemon), new Date().toISOString()],
    );
  },
};
