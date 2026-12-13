# storm-passage — Storm Passage

Mirror of https://storm-passage.pages.dev/ (WebXR pilot-boat storm game by
heldeneye). Single-file site: everything is inline in `index.html`
(4,001,549 bytes, SHA-256 `d9c2f20278ced373044c4bce407788d5d4b07f3158e022d1dda9fc6b5d1d4b7b`),
byte-identical to origin — no Cloudflare script on this site.

- Inline `<script type="module">` (669,736 bytes): three.js bundle + game.
  REA `analyze_javascript_application` on that module extracted verbatim:
  154,211 AST nodes, 27 findings, 0 parse failures
  (Evidence `ev_b1c8a7a1c549cd9c0e8ecf7614bf559a585955738421e9df195ec7862d523ea6`);
  REA on the folder itself reports the HTML with 54 findings.
  `node --check` on the module also passes.
- 5 textures embedded as base64 JPEG chunks in
  `<script type="application/octet-stream" data-texture="0..4">` blocks,
  reassembled and loaded via `TextureLoader.loadAsync(dataURI)` — no
  external asset files.
- `privacy.html` (linked from the page), byte-identical to origin.
- AdSense: the module dynamically loads `adsbygoogle.js` when the
  `google-adsense-account` meta is present (as on origin) — kept as-is.

## Run

```bash
python3 -m http.server 8768   # in this folder
# open http://127.0.0.1:8768/
```
