import { database, executeQuery } from './sqlite';
import { DATABASE_SCHEMA, DATABASE_VERSION } from './schema';
import type { DatabaseMetaRow } from '../utils';

let initializationPromise: Promise<void> | null = null;

const runMigrations = async () => {
  await database.transaction(async transaction => {
    await transaction.executeAsync(DATABASE_SCHEMA[0]);

    const versionResult = await transaction.executeAsync<DatabaseMetaRow>(
      "SELECT value FROM app_meta WHERE key = 'database_version' LIMIT 1",
    );
    const currentVersion = Number(versionResult.rows.item(0)?.value ?? 0);

    if (currentVersion < 1) {
      for (const statement of DATABASE_SCHEMA.slice(1)) {
        await transaction.executeAsync(statement);
      }
    }

    await transaction.executeAsync(
      `INSERT OR REPLACE INTO app_meta (key, value) VALUES ('database_version', ?)`,
      [DATABASE_VERSION.toString()],
    );
  });
};

export const initDatabase = () => {
  if (!initializationPromise) {
    initializationPromise = runMigrations().catch(error => {
      initializationPromise = null;
      throw error;
    });
  }

  return initializationPromise;
};

export { database, executeQuery };
