# apex-san-francisco — APEX · San Francisco 2086

Mirror of https://sf-f1.vercel.app/ ("APEX — San Francisco 2086", APX-07
Grand Prix from the Golden Gate to the Financial District), saved with REA
(`reverse-engineer-anything`): `analyze_javascript_application` on this
folder — JS bundle parsed, 141,273 AST nodes, 26 findings, 0 parse failures
(Evidence `ev_5993c903fc0e67c0c25ff9fcd28f30e6479ea060e574c15890ae6f8be1e76740`).

17 files, 35 MB:
- `index.html` — byte-identical to origin (no Cloudflare script).
  SHA-256 `1a3e72fdf90a93dcdd0884b3dcf8bc8ef7a2b5e3a012a2de11574273951406e8`
- `assets/index-zr84bHIp.js` (SHA-256 `9d6a43c3285eedc75a04d5f42d8b00fc7d9aca8314034797d5c660c8f6aae76f`), `assets/index-L-HGK9OJ.css`
- Game assets loaded at runtime via `Ci(name)` → `assets/<name>`:
  `apx07.bin` (car), `field.json` (track field), `marin.png`, `pacific.png`
  (textures), `slipstream.mp3` (music), `APEX.mp4` (26 MB intro movie)
- `assets/crossing.jpg`, responsive backdrop `<picture>` sources
  `assets/portrait.jpg` / `tablet.jpg` / `panorama.jpg`, `mark.svg`,
  3x Barlow/Anton/IBM Plex Mono woff2 fonts

All local references verified HTTP 200 when served locally. The meshoptimizer
worker in the bundle is created from an inline Blob — no external file.

## Run

```bash
python3 -m http.server 8770   # in this folder
# open http://127.0.0.1:8770/
```
