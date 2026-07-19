import { open } from 'react-native-nitro-sqlite';
import type { QueryResultRow, SQLiteQueryParams } from 'react-native-nitro-sqlite';

export const database = open({ name: 'pokedex.db' });

export const executeQuery = async <T extends QueryResultRow>(
  query: string,
  params: SQLiteQueryParams = [],
): Promise<T[]> => {
  const result = await database.executeAsync<T>(query, params);

  return result.rows._array;
};
