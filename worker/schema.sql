-- 衣价志 · Cloudflare D1 schema
-- Apply with:
--   npx wrangler d1 execute yijia-prices --remote --file=schema.sql

CREATE TABLE IF NOT EXISTS crawl_runs (
  id TEXT PRIMARY KEY,
  quarter TEXT NOT NULL,
  started_at TEXT NOT NULL,
  finished_at TEXT,
  status TEXT NOT NULL DEFAULT 'running',
  keywords_total INTEGER NOT NULL DEFAULT 0,
  keywords_done INTEGER NOT NULL DEFAULT 0,
  samples INTEGER NOT NULL DEFAULT 0,
  matched INTEGER NOT NULL DEFAULT 0,
  error TEXT
);

CREATE TABLE IF NOT EXISTS price_samples (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  run_id TEXT NOT NULL,
  product_id TEXT NOT NULL,
  platform TEXT NOT NULL,
  sku TEXT NOT NULL,
  title TEXT NOT NULL,
  brand_id TEXT,
  tier TEXT,
  price REAL NOT NULL,
  list_price REAL,
  url TEXT,
  crawled_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_samples_product ON price_samples (product_id, id DESC);
CREATE INDEX IF NOT EXISTS idx_samples_run ON price_samples (run_id);

CREATE TABLE IF NOT EXISTS snapshots (
  id TEXT PRIMARY KEY,
  run_id TEXT NOT NULL,
  quarter TEXT NOT NULL,
  created_at TEXT NOT NULL,
  payload TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_snapshots_created ON snapshots (created_at DESC);

CREATE TABLE IF NOT EXISTS crawl_state (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
