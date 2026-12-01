-- D1 schema for play.aboddy.com leaderboards (name-only players, no accounts).
CREATE TABLE IF NOT EXISTS players (
  key_hash    TEXT PRIMARY KEY,          -- SHA-256 of the random key kept in the player's browser
  name        TEXT NOT NULL,
  name_lc     TEXT NOT NULL UNIQUE,
  created     TEXT NOT NULL,
  ip_hash     TEXT,                      -- truncated hash, only used to slow down name spam
  banned      INTEGER NOT NULL DEFAULT 0,
  renames     INTEGER NOT NULL DEFAULT 0,
  rename_hour TEXT
);
CREATE INDEX IF NOT EXISTS players_ip ON players (ip_hash, created);

CREATE TABLE IF NOT EXISTS best (
  key_hash  TEXT NOT NULL,
  game      TEXT NOT NULL,
  best      REAL NOT NULL,
  runs      INTEGER NOT NULL DEFAULT 0,
  updated   TEXT NOT NULL,
  last_post INTEGER,
  PRIMARY KEY (key_hash, game)
);
CREATE INDEX IF NOT EXISTS best_game ON best (game, best);

CREATE TABLE IF NOT EXISTS log (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  key_hash TEXT NOT NULL,
  game     TEXT NOT NULL,
  score    REAL NOT NULL,
  created  TEXT NOT NULL
);
