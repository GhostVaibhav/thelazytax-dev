# The Lazy Tax: screenshot gallery (dev.thelazy.site)

Plain HTML/CSS/JS, no build step. Colours are the app's `AppPalette.classic` (`lib/config/theme.dart`); font is Nunito (self-hosted in `fonts/`).

## Run locally
    python3 -m http.server 8765   # then open http://localhost:8765

## Deploy
Any static host works; publish this folder as the site root and point `dev.thelazy.site` at it (CNAME / DNS record at the host).
- Cloudflare Pages / Netlify / GitHub Pages: build command none, output directory `/`.
- Plain server: copy the folder contents to the web root.
No server config needed; every path is relative.

## Add a screenshot
1. `tools/optimise.sh path/to/shot.png my-shot-name` (needs `cwebp`; makes `img/my-shot-name-480.webp` and `-1200.webp`).
2. Add one entry to a group in `data.js`: `{ id: 'my-shot-name', title, desc, tags: [...], alt, ar }`. Tags drive the filter chips.
3. Reload. Make sure the capture has no debug pills (see below).

## Add a motion clip
Put `clips/<id>.mp4` and `clips/<id>-poster.webp` in place and add `{ id, title, desc, alt }` to `CLIPS` in `data.js`.
Record: `xcrun simctl io booted recordVideo --codec h264 raw.mov`, then
`ffmpeg -i raw.mov -vf "fps=30,scale=360:-2" -an -crf 28 -movflags +faststart clips/<id>.mp4`.

## Flow diagram
`FLOW_NODES` / `FLOW_EDGES` in `data.js`, derived from `lib/config/router.dart` and the screens' `push/go` calls. Edit there when routes change.

## Debug pills
The app's debug preview pills (`ProDebugSimulateChip`) are hidden by default; show them with `--dart-define=DEBUG_CHIPS=true`. Capture without it.
