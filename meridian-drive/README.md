# meridian-drive — Meridian · Kitano Drive

Mirror of https://meridian-drive.basicdough1.chatgpt.site/ (Three.js driving
game by MORAX), saved with REA (`reverse-engineer-anything`):
`analyze_javascript_application` on this folder — 28 JS files parsed,
279,242 AST nodes, 104 findings, 0 parse failures
(Evidence `ev_9de33802616066b941426ac579b1df6d6bb85dfb240a20a4b2df06e72957281c`).

62 files, 59 MB: `index.html`, `style.css`, `touch.css`, `meridian.jpg`,
`tools/Meridian.ico`, `src/*.js` (25 modules), `vendor/package/` (three.js),
`assets/` (bmw `m8.bin` 24MB, traffic bins, flora trees/textures, env
textures + HDR skies, architecture facades, Barlow font).

Notes:
- `index.html` is the origin HTML minus the Cloudflare edge challenge script
  (`/cdn-cgi/...`, not app code). SHA-256 `fdb6e77e35ce89d672a55edcb7c1091dd32eba9bdc69ebd8f193a85cb0eb9bc3`.
- `tools/qa.js` is 404 on the origin and unreachable (`qa=false` hardcoded in
  `index.html`), so it is intentionally absent — identical to origin behavior.
- UI text is Russian in the original (title, loading "ЗАГРУЗКА ДОЛИНЫ").
  No translation applied to this copy.

## Run

```bash
python3 -m http.server 8766   # in this folder
# open http://127.0.0.1:8766/
```
