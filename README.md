# the-game3d

Five browser 3D games, saved as static sites (each folder is self-contained; `aftershock-spawn` is a platform shell — see its README for backend dependencies):

| Folder | Game | Run |
|---|---|---|
| `rea-robot/` | 长风 · 云海飞行 (Longwind · Sea of Clouds) — mech free-flight over cloud seas, by 歸藏 | `python3 -m http.server 8765` |
| `meridian-drive/` | Meridian · Kitano Drive — BMW M8 free driving in Kitano, by MORAX | `python3 -m http.server 8766` |
| `25d-earthtojake/` | 2.5D — WASD city explorer | `python3 -m http.server 8767` |
| `storm-passage/` | Storm Passage — pilot boat in an Atlantic storm (WebXR), by heldeneye | `python3 -m http.server 8768` |
| `aftershock-spawn/` | Aftershock — Spawn platform room page (Next.js shell; needs Spawn backend to enter) | `python3 -m http.server 8769` |

Each subfolder has its own README with file hashes and details.
Built/saved with REA (`reverse-engineer-anything`):
`analyze_javascript_application` — all bundles parse with 0 failures.

Note: `rea-robot/index.html` is statically translated to English
(the game's own zh→en dictionary); the other two are byte-identical mirrors
of their origins (minus Cloudflare challenge scripts injected by the CDN).
