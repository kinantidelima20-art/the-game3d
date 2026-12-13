# 25d-earthtojake — 2.5D

Mirror of https://25d.earthtojake.com/ ("2.5D" — WASD city game), saved with
REA (`reverse-engineer-anything`): `analyze_javascript_application` on this
folder parses the JS bundle with 0 parse failures (syntax coverage complete;
the 5.7 MB minified bundle needs `max_heap_mb` raised in REA, semantics stay
unexamined — Evidence `ev_079cb0cbb7bead86d896ed1d2dcca3dd020e0936b5893c9fb70adbc8340d8791`).
`node --check` also passes.

9 files, 9.5 MB:
- `index.html` — byte-identical to origin (no Cloudflare script on this site).
  SHA-256 `f3b0bbb2b8953c076a73eb5c363fcf7f15c5c6dc566b286727582625d621d1fc`
- `assets/index-bWaQDrg1.js` (5.7 MB bundle, SHA-256 `671f14122a53be88cb8237e5ca1ed4c4adee8be8dfe77f127576c04d1defeed5`)
- `assets/index-B04PzigQ.css`
- Music: `crossings-D4z60vKR.mp3`, `rooftops-DBAoloaB.mp3`
- Fonts: 4x Barlow (woff/woff2) referenced from the CSS

Notes:
- The meshoptimizer worker in the bundle is created from an inline Blob
  (function `toString()`), not an external file — nothing missing.
- The bundle POSTs telemetry to `/play` only when served from the exact
  origin `https://25d.earthtojake.com`; locally that check is false and the
  call is skipped.

## Run

```bash
python3 -m http.server 8767   # in this folder
# open http://127.0.0.1:8767/
```
