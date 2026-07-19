export const DATABASE_VERSION = 1;

export const DATABASE_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS app_meta (
    key TEXT PRIMARY KEY NOT NULL,
    value TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS pokemon_list (
    id INTEGER PRIMARY KEY NOT NULL,
    name TEXT NOT NULL,
    url TEXT NOT NULL,
    image TEXT NOT NULL,
    position INTEGER NOT NULL,
    updated_at_local TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS pokemon_list_metadata (
    cache_id INTEGER PRIMARY KEY NOT NULL CHECK (cache_id = 1),
    count INTEGER NOT NULL,
    next TEXT,
    previous TEXT,
    updated_at_local TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS pokemon_details (
    id INTEGER PRIMARY KEY NOT NULL,
    name TEXT NOT NULL UNIQUE,
    payload_json TEXT NOT NULL,
    updated_at_local TEXT NOT NULL
  )`,
  'CREATE INDEX IF NOT EXISTS idx_pokemon_list_position ON pokemon_list(position)',
  'CREATE INDEX IF NOT EXISTS idx_pokemon_list_name ON pokemon_list(name)',
  'CREATE INDEX IF NOT EXISTS idx_pokemon_details_name ON pokemon_details(name)',
];
