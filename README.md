# play.aboddy.com

**AI MADE THIS**: 20 free browser games and toys built with AI, plus **Iron Frontier**, a browser RTS, featured at the top.

Live: https://play.aboddy.com

## How it works
- `public/`: the one-page arcade. Plain HTML, CSS and JavaScript. Each game is its own file in `public/assets/js/g/` and loads only when you open it.
- `src/worker.js`: a Cloudflare Worker that serves the page, the leaderboard API (`/api/*`) and proxies Iron Frontier from its own Worker under `/iron-frontier/`.
- `schema.sql`: the Cloudflare D1 (SQLite) tables for leaderboards.

## Leaderboards without accounts
Players type a name. The browser keeps a random key, and the server stores only a hash of it, so a name stays tied to the browser that claimed it. No email, no passwords. Scores are range-checked per game and rate-limited, and names go through a filter.

## Deploy
Pushes to `main` deploy automatically through Cloudflare Workers Builds (`npx wrangler deploy`).

One-time setup:
```
npx wrangler d1 create play-aboddy          # put the id in wrangler.jsonc
npx wrangler d1 execute play-aboddy --remote --file=schema.sql
```

## Origin
Ported from a WordPress plugin I built (Elementor page, WP REST API, MySQL) to a static site plus one Worker, with no WordPress and no server to maintain.
