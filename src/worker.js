// play.aboddy.com: static arcade + leaderboard API (D1) + Iron Frontier proxied under /iron-frontier/.
import GAMES from './games.json';

const B = GAMES.boards;       // id -> [label, order(max|min|sum), minScore, maxScore, unit]
const HOWTO = GAMES.howto;    // id -> {name, lead, how[], keys}
const IRON = '/iron-frontier';

const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra } });
const err = (message, status = 400) => json({ message }, status);
const now = () => new Date().toISOString().slice(0, 19).replace('T', ' ');

async function sha(s) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}

// Same rules as the WordPress plugin.
const BAD = ['fuck', 'fuk', 'fck', 'shit', 'cunt', 'bitch', 'nigg', 'niga', 'fag', 'slut', 'whore', 'rape', 'pedo', 'porn', 'dick', 'cock', 'pussy', 'penis', 'vagina', 'tits', 'boob', 'asshole', 'dumbass', 'jackass', 'bastard', 'retard', 'nazi', 'hitler', 'kkk', 'sex', 'anal', 'cum', 'jizz', 'twat', 'wank', 'chink', 'spic', 'kike', 'tranny'];
const RESERVED = ['admin', 'administrator', 'moderator', 'mod', 'staff', 'support', 'root', 'system', 'official', 'anthropic', 'claude', 'guest', 'null', 'undefined', 'aboddy', 'aaronboddy'];
function isBad(name) {
  const map = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', 8: 'b', 9: 'g', '@': 'a', $: 's', '!': 'i', '|': 'i' };
  const s = name.toLowerCase().split('').map(c => map[c] || c).join('').replace(/[^a-z]/g, '');
  const s2 = s.replace(/(.)\1+/g, '$1');
  return BAD.some(b => s.includes(b) || s2.includes(b)) || RESERVED.includes(s);
}
async function nameError(db, name, keyHash) {
  if (!/^[A-Za-z0-9_-]{3,20}$/.test(name)) return 'Names are 3-20 characters: letters, numbers, _ or -.';
  if (isBad(name)) return 'That name is not allowed. Keep it friendly.';
  const row = await db.prepare('SELECT key_hash FROM players WHERE name_lc = ?').bind(name.toLowerCase()).first();
  return row && row.key_hash !== keyHash ? 'That name is taken.' : '';
}

async function player(req, db) {
  const key = (req.headers.get('x-player-key') || '').trim();
  if (key.length < 16 || key.length > 80) return null;
  const kh = await sha('amt:' + key);
  const row = await db.prepare('SELECT key_hash, name, created, banned FROM players WHERE key_hash = ?').bind(kh).first();
  return row ? row : { key_hash: kh, name: '', created: null, banned: 0, isNew: true };
}

async function rank(db, game, best) {
  const op = B[game][1] === 'min' ? '<' : '>';
  const r = await db.prepare(`SELECT COUNT(*) AS n FROM best b JOIN players p ON p.key_hash = b.key_hash WHERE p.banned = 0 AND b.game = ? AND b.best ${op} ?`).bind(game, best).first();
  return (r ? r.n : 0) + 1;
}

async function boardRows(db, game, limit) {
  const ord = B[game][1] === 'min' ? 'ASC' : 'DESC';
  const { results } = await db.prepare(
    `SELECT p.name, b.best, b.runs, b.updated FROM best b JOIN players p ON p.key_hash = b.key_hash
     WHERE b.game = ? AND p.banned = 0 ORDER BY b.best ${ord}, b.updated ASC LIMIT ?`).bind(game, limit).all();
  return results.map((r, i) => ({ rank: i + 1, name: r.name, best: +r.best, runs: +r.runs, updated: r.updated }));
}

async function userStats(db, p) {
  const { results } = await db.prepare('SELECT game, best, runs, updated FROM best WHERE key_hash = ?').bind(p.key_hash).all();
  const games = []; let runs = 0, crowns = 0;
  for (const r of results) {
    if (!B[r.game]) continue;
    const rk = await rank(db, r.game, +r.best);
    if (rk === 1) crowns++;
    runs += +r.runs;
    games.push({ game: r.game, label: B[r.game][0], unit: B[r.game][4], best: +r.best, runs: +r.runs, rank: rk, updated: r.updated });
  }
  games.sort((a, b) => a.rank - b.rank);
  return { name: p.name, joined: p.created, games_played: games.length, runs, crowns, games };
}

// Create tables on first use, so a fresh D1 database needs no manual setup.
const SCHEMA = [
  'CREATE TABLE IF NOT EXISTS players (key_hash TEXT PRIMARY KEY, name TEXT NOT NULL, name_lc TEXT NOT NULL UNIQUE, created TEXT NOT NULL, ip_hash TEXT, banned INTEGER NOT NULL DEFAULT 0, renames INTEGER NOT NULL DEFAULT 0, rename_hour TEXT)',
  'CREATE INDEX IF NOT EXISTS players_ip ON players (ip_hash, created)',
  'CREATE TABLE IF NOT EXISTS best (key_hash TEXT NOT NULL, game TEXT NOT NULL, best REAL NOT NULL, runs INTEGER NOT NULL DEFAULT 0, updated TEXT NOT NULL, last_post INTEGER, PRIMARY KEY (key_hash, game))',
  'CREATE INDEX IF NOT EXISTS best_game ON best (game, best)',
  'CREATE TABLE IF NOT EXISTS log (id INTEGER PRIMARY KEY AUTOINCREMENT, key_hash TEXT NOT NULL, game TEXT NOT NULL, score REAL NOT NULL, created TEXT NOT NULL)',
];
let ready = null;
const ensure = db => (ready ||= db.batch(SCHEMA.map(q => db.prepare(q))).catch(e => { ready = null; throw e; }));

async function api(req, env, path) {
  const db = env.DB;
  if (path !== 'howto') await ensure(db);
  const url = new URL(req.url), q = url.searchParams;
  const body = req.method === 'POST' ? await req.json().catch(() => ({})) : {};

  if (path === 'howto') {
    const g = HOWTO[q.get('game') || ''];
    return g ? json(g, 200, { 'cache-control': 'public, max-age=3600' }) : err('Unknown game.', 404);
  }

  if (path === 'check-name') {
    const p = await player(req, db);
    const e = await nameError(db, (q.get('username') || '').trim(), p ? p.key_hash : '');
    return json({ ok: !e, message: e || 'Available!' });
  }

  if (path === 'name' && req.method === 'POST') {
    const p = await player(req, db);
    if (!p) return err('Missing player key. Refresh and try again.', 403);
    const name = String(body.username || '').trim();
    const e = await nameError(db, name, p.key_hash);
    if (e) return err(e);
    if (p.isNew) {
      const ip = req.headers.get('cf-connecting-ip') || 'x';
      const ih = (await sha('ip:' + ip)).slice(0, 16), hour = now().slice(0, 13);
      const c = await db.prepare('SELECT COUNT(*) AS n FROM players WHERE ip_hash = ? AND substr(created,1,13) = ?').bind(ih, hour).first();
      if (c && c.n >= 8) return err('Too many new names from here. Try again later.', 429);
      await db.prepare('INSERT INTO players (key_hash, name, name_lc, created, ip_hash, renames, rename_hour) VALUES (?,?,?,?,?,0,?)')
        .bind(p.key_hash, name, name.toLowerCase(), now(), ih, hour).run();
    } else {
      if (p.banned) return err('This name can no longer post scores.', 403);
      const r = await db.prepare('SELECT renames, rename_hour FROM players WHERE key_hash = ?').bind(p.key_hash).first();
      const hour = now().slice(0, 13), n = r.rename_hour === hour ? r.renames + 1 : 1;
      if (n > 10) return err('You have changed your name a lot. Try again later.', 429);
      await db.prepare('UPDATE players SET name = ?, name_lc = ?, renames = ?, rename_hour = ? WHERE key_hash = ?')
        .bind(name, name.toLowerCase(), n, hour, p.key_hash).run();
    }
    return json({ ok: true, user: { name } });
  }

  if (path === 'score' && req.method === 'POST') {
    const p = await player(req, db);
    if (!p || p.isNew || !p.name) return err('Pick a name first.', 403);
    if (p.banned) return err('This name can no longer post scores.', 403);
    const g = String(body.game || '');
    const cfg = B[g];
    if (!cfg) return err('Unknown game.');
    const v = Number(body.score);
    if (!Number.isFinite(v) || v < cfg[2] || v > cfg[3]) return err('That score looks suspicious.');
    const row = await db.prepare('SELECT best, runs, last_post FROM best WHERE key_hash = ? AND game = ?').bind(p.key_hash, g).first();
    const t = now(), ms = Date.now();
    if (row && row.last_post && ms - row.last_post < 3000) return err('Slow down a little.', 429);
    let best, pb;
    if (!row) {
      best = v; pb = true;
      await db.prepare('INSERT INTO best (key_hash, game, best, runs, updated, last_post) VALUES (?,?,?,?,?,?)').bind(p.key_hash, g, best, 1, t, ms).run();
    } else {
      const old = +row.best;
      best = cfg[1] === 'sum' ? old + v : cfg[1] === 'min' ? Math.min(old, v) : Math.max(old, v);
      if (cfg[1] === 'sum') best = Math.min(best, 1e9);
      pb = best !== old;
      await db.prepare(`UPDATE best SET best = ?, runs = runs + 1, last_post = ?${pb ? ', updated = ?' : ''} WHERE key_hash = ? AND game = ?`)
        .bind(...(pb ? [best, ms, t] : [best, ms]), p.key_hash, g).run();
    }
    if (pb && cfg[1] !== 'sum') await db.prepare('INSERT INTO log (key_hash, game, score, created) VALUES (?,?,?,?)').bind(p.key_hash, g, best, t).run();
    return json({ ok: true, best, pb, rank: await rank(db, g, best), unit: cfg[4] });
  }

  if (path === 'board') {
    const g = q.get('game') || '';
    if (!B[g]) return err('Unknown game.');
    const lim = Math.max(1, Math.min(50, parseInt(q.get('limit') || '10', 10) || 10));
    const p = await player(req, db);
    let me = null;
    if (p && !p.isNew) {
      const b = await db.prepare('SELECT best FROM best WHERE key_hash = ? AND game = ?').bind(p.key_hash, g).first();
      if (b) me = { best: +b.best, rank: await rank(db, g, +b.best) };
    }
    return json({ game: g, label: B[g][0], unit: B[g][4], order: B[g][1], rows: await boardRows(db, g, lim), me });
  }

  if (path === 'leaders') {
    const champions = [], crowns = {};
    for (const g of Object.keys(B)) {
      const top = await boardRows(db, g, 1);
      if (top.length) { champions.push({ game: g, label: B[g][0], unit: B[g][4], name: top[0].name, best: top[0].best }); crowns[top[0].name] = (crowns[top[0].name] || 0) + 1; }
    }
    const cr = Object.entries(crowns).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([name, c]) => ({ name, crowns: c }));
    const active = (await db.prepare(`SELECT p.name, SUM(b.runs) AS runs, COUNT(b.game) AS games FROM best b JOIN players p ON p.key_hash = b.key_hash
      WHERE p.banned = 0 GROUP BY b.key_hash ORDER BY runs DESC LIMIT 10`).all()).results;
    const recent = (await db.prepare(`SELECT p.name, l.game, l.score, l.created FROM log l JOIN players p ON p.key_hash = l.key_hash
      WHERE p.banned = 0 ORDER BY l.id DESC LIMIT 12`).all()).results.map(x => ({ ...x, label: B[x.game] ? B[x.game][0] : x.game, unit: B[x.game] ? B[x.game][4] : '', score: +x.score }));
    const t = await db.prepare('SELECT COUNT(DISTINCT key_hash) AS players, COALESCE(SUM(runs),0) AS runs FROM best').first();
    return json({ champions, crowns: cr, active, recent, totals: { players: +t.players, runs: +t.runs } });
  }

  if (path === 'user') {
    const name = (q.get('name') || '').trim().toLowerCase();
    const p = await db.prepare('SELECT key_hash, name, created, banned FROM players WHERE name_lc = ?').bind(name).first();
    if (!p || p.banned) return err('No player by that name.', 404);
    return json(await userStats(db, p));
  }

  return err('Not found.', 404);
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const path = url.pathname;

    if (path.startsWith('/api/')) {
      try { return await api(req, env, path.slice(5).replace(/\/+$/, '')); }
      catch (e) { console.error('api error', e && e.stack || e); return err('Something went wrong. Try again in a moment.', 500); }
    }

    // Iron Frontier lives in its own Worker; serve it under /iron-frontier/.
    if (path === IRON) return Response.redirect(url.origin + IRON + '/', 301);
    if (path.startsWith(IRON + '/')) {
      const u = new URL(req.url);
      u.pathname = path.slice(IRON.length) || '/';
      return env.IRON.fetch(new Request(u, req));
    }

    // Old WordPress game URLs (/ai-made-this/<slug>/) -> the one-pager.
    if (path.startsWith('/ai-made-this')) {
      const slug = path.split('/').filter(Boolean)[1] || '';
      const id = Object.keys(HOWTO).find(k => GAMES.slugs && GAMES.slugs[k] === slug);
      return Response.redirect(url.origin + '/' + (id ? '#' + id : ''), 301);
    }

    return env.ASSETS.fetch(req);
  },
};
