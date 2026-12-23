# m8-gui: notes for Claude

**Live page (GitHub Pages): https://woodypianoshack.github.io/m8-gui/** (not published yet, 2026-12-23)

A fork of derkyjadex/M8WebDisplay (MIT, James Deery) that draws the M8 screen text with smooth web fonts.
Public repo. The `upstream` remote is the original; `origin` is woodypianoshack/m8-gui.

## Rules

- Keep it minimal: no new features beyond readable text, few changes to the original code, so that upstream
  changes are easy to merge. Keep upstream's copyright headers and history.
- Fonts stay unmodified (the app is shared, some people want each font as designed). Each font added needs
  its licence file in `fonts/` and a row in the README credits.
- No personal information in any file or commit. Commit as woodypianoshack with the GitHub noreply address.
- Ask before committing or pushing unless the owner has said otherwise for the task.

## Layout of the change

- `js/font-atlas.js`: font list and glyph drawing, at the display's resolution, one atlas per M8 font mode.
- `js/gl-renderer.js`, `shaders/text.*`, `shaders/wave.vert`: high-resolution canvas, same 320x240 coordinates.
- `js/settings.js`, `js/main.js`: the Font and Font Weight menu settings.
- `fonts/`: woff2 files, licences, `fonts.css`. The Makefile inlines them, so the app works offline.
- `js/renderer.js` (Canvas + SVG display type) is untouched and keeps the pixel fonts.

## Publishing

`make deploy` (needs Node), then push the contents of `deploy/` to the `gh-pages` branch. A GitHub Actions
workflow was not used: the saved push token has no `workflow` scope.
