# aftershock-spawn — Aftershock | Spawn

Static shell mirror of https://www.spawn.co/@mattshumer/aftershock?room
(Next.js app, title "Aftershock | Spawn"), saved with REA
(`reverse-engineer-anything`): `analyze_javascript_application` on this
folder — 14 JS chunks parsed, 563,235 AST nodes, 253 findings, 0 parse
failures (Evidence `ev_9476868ed970a0029bcd42b5ad8772da48dfad7e54dafcad21d68afa8914c649`).

23 files, 2.6 MB: `index.html` (531,542 bytes, SHA-256
`e47305043fb14be11136b7e9bb38774004889b29d5b7ecacd20f15fe6e54d6a9`),
16 Next.js chunks (14 JS + 2 CSS) under `_next/static/immutable/chunks/`,
icons (`apple-icon.png`, `icon.png`, `favicon.ico`, `logo.png` referenced by
`manifest.webmanifest`), and `mark/spawn-in.d68f2eb3.png`.
All 23 local references in the served page return HTTP 200 locally.

## Important: backend-dependent

Spawn is a platform — this folder is the client shell only. At runtime the
page talks to servers that are NOT part of these static files:

- World/room data and assets: `spawnfile.io` / `game-play.spawnfile.io`
  (models, media, moment films), `kiln.spawn.co` (storage/avatars)
- API: `www.spawn.co/api/...` (session, heartbeat, player settings, ...)
- Multiplayer: `play.bigspawn.net` / `play.spawn.co`

The world's source repo (`git.spawn.co/@mattshumer/aftershock.git`) requires
authentication, so it could not be cloned. Served locally, the page renders
its shell/SSR content and loads remote media while online, but entering the
room/multiplayer will fail without the Spawn backend. `/download` (a
separate landing page) and `/ground/` (404 on origin) were not saved.

## Run

```bash
python3 -m http.server 8769   # in this folder
# open http://127.0.0.1:8769/@mattshumer/aftershock?room
# (static hosting: index.html is the SSR snapshot of that URL)
```
