# rea-robot — 长风 · 云海飞行

Replica of https://changfeng-guizang.op7418.chatgpt.site/ built with REA
(`reverse-engineer-anything` skill): `analyze_javascript_application` on the
downloaded site and again on this folder — identical graph
(234,586 AST nodes, 119 findings, 1 parsed JS file, 0 parse failures).

## Files (byte-identical to origin, SHA-256 verified)

| File | SHA-256 |
|---|---|
| `flight.js` | e67a9667d21a2c9d12e78ed0da582bbe45ee03896b564dc1567ae32841aef80b |
| `flight.css` | 1f79d8671b6acb76479fec3b0a33478e80f3c8a56091b19e0031de0cf6b904b7 |
| `cover.jpg` | 706514780bbcff40a84f4e5fa014e66de067a0035b790f252d1d5c6546a249f9 |
| `play.mp4` | 1b2f85eaa02aa0c71180091202e055fc840873696c1f8756531182660bbded46 |
| `index.html` | origin HTML minus the Cloudflare edge challenge script (1114 bytes, `/cdn-cgi/...` — not app code, 404s locally), then statically translated to English using the game's own zh→en dictionary (224 pairs in `flight.js`), `lang="en"`, and a `changfeng.language=en` localStorage seed so the intro/loading screen is English from first paint. SHA-256 `eb42e64ccdfe0643d4a15b78220baa4f68cfd1745a9395e58e2ea03221bfe5cc`. The only CJK left is `中文`, the label of the "switch to Chinese" button. |

`flight.js` is a three.js bundle (MIT, © 2010-2025 three.js authors) + game code.
Only external assets referenced in JS: `cover.jpg`, `play.mp4` — both included.

## Run

```bash
python3 -m http.server 8765   # in this folder
# open http://127.0.0.1:8765/
```

Any static server works. Note: `python3 -m http.server` ignores HTTP Range,
so the demo video (`play.mp4`) may not seek locally — use a range-capable
static server (nginx, `npx serve`) for full video seeking.
