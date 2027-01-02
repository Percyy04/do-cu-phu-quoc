CREATE TABLE IF NOT EXISTS requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  phone TEXT NOT NULL,
  product TEXT,
  details TEXT NOT NULL,
  created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categories (
  name TEXT PRIMARY KEY
);

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  data TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_products_status
  ON products (json_extract(data, '$.status'));

CREATE TABLE IF NOT EXISTS images (
  url TEXT PRIMARY KEY,
  content_type TEXT NOT NULL DEFAULT 'image/webp',
  created INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_images_created
  ON images (created);

CREATE TABLE IF NOT EXISTS tracking (
  id INTEGER PRIMARY KEY,
  status TEXT NOT NULL,
  note TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS history (
  id TEXT PRIMARY KEY,
  title TEXT
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  expires_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS login_attempts (
  ip_hash TEXT PRIMARY KEY,
  count INTEGER NOT NULL,
  reset_at INTEGER NOT NULL
);
