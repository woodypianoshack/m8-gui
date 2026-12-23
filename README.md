# m8-gui: M8 Headless display with easy-to-read fonts

## Try it

The live page will be on GitHub Pages at **https://woodypianoshack.github.io/m8-gui/**
(not published yet).

Open the link in Chrome or Edge on a computer, plug in your
[M8 Headless](https://github.com/DirtyWave/M8HeadlessFirmware) (Teensy 4.1) and press **Connect**.
There is nothing to install. Close any other page or program that is using the M8 first.

## What it is

A fork of **[M8WebDisplay](https://github.com/derkyjadex/M8WebDisplay) by James Deery** and contributors.
All the hard work of talking to the M8 is theirs. This fork changes one thing: the screen text.

The M8 sends drawing commands rather than pixels, so the display can draw each character in a smooth
font at the resolution of your screen, in the same character grid as the original. Layouts don't move.

In the menu:

- **Font**: 17 monospace fonts. B612 Mono, Azeret Mono and Courier Prime have a zero without a dot or slash.
- **Font Weight**: Extra Light, Light, Normal or Bold. A font without the chosen weight uses its nearest one.

Your choice is remembered. Adding `?font=hack` (or another name from `js/font-atlas.js`) to the address
selects a font. The fonts apply to the default **WebGL2** display type; **Canvas + SVG** keeps the
original pixel fonts.

Keys are the same as in the original: arrows, `Z` OPTION, `X` EDIT, `Left Shift` SHIFT, `Space` PLAY.

## Supported platforms

As for the original: Chrome or Edge 89+ on macOS, Windows and Linux, and Chrome on Android (without audio).
On Ubuntu and Debian you may need to add yourself to the `dialout` group to open the serial port.

Tested so far with M8 Headless 6.6.5 on a Mac in Chrome.

## Developing

You need a unix-like environment and [Node.js](https://nodejs.org/).

```
make run
```

builds the debug version and serves it at http://localhost:8000/.
Run `make` again after editing the `*.scss` files, shaders or fonts.

```
make deploy
```

builds the release version into `deploy/`. The live page is the contents of that folder, pushed to the
`gh-pages` branch, which GitHub Pages serves.

To add a font: put its `.woff2` files and licence in `fonts/`, add its `@font-face` lines to
`fonts/fonts.css` and its name to `FONTS` in `js/font-atlas.js`.

## Credits

- [M8WebDisplay](https://github.com/derkyjadex/M8WebDisplay), © 2021-2022 James Deery, MIT licence.
  This repository keeps its full history, so every contributor's work stays attributed.
- The pixel fonts used by the menus come with M8WebDisplay and follow the M8's own fonts by
  [Trash80](https://github.com/trash80), creator of the M8.
- [Dirtywave](https://dirtywave.com/) for the M8 and the
  [M8 Headless firmware](https://github.com/DirtyWave/M8HeadlessFirmware).

This is an unofficial project, not affiliated with or endorsed by Dirtywave.

### Fonts

Latin subsets, unmodified. All come from [Google Fonts](https://fonts.google.com/) except Hack, which
comes from [its own project](https://github.com/source-foundry/Hack). Full licence texts are in `fonts/`
and are published with the app.

| Font | Project | Licence |
| --- | --- | --- |
| Atkinson Hyperlegible Mono | [googlefonts/atkinson-hyperlegible-next-mono](https://github.com/googlefonts/atkinson-hyperlegible-next-mono) | OFL 1.1 |
| Azeret Mono | [displaay/azeret](https://github.com/displaay/azeret) | OFL 1.1 |
| B612 Mono | [polarsys/b612](https://github.com/polarsys/b612) | OFL 1.1 |
| Cascadia Code | [microsoft/cascadia-code](https://github.com/microsoft/cascadia-code) | OFL 1.1 |
| Courier Prime | [quoteunquoteapps/CourierPrime](https://github.com/quoteunquoteapps/CourierPrime) | OFL 1.1 |
| DM Mono | [googlefonts/dm-mono](https://github.com/googlefonts/dm-mono) | OFL 1.1 |
| Fira Code | [tonsky/FiraCode](https://github.com/tonsky/FiraCode) | OFL 1.1 |
| Hack | [source-foundry/Hack](https://github.com/source-foundry/Hack) | MIT and Bitstream Vera |
| IBM Plex Mono | [IBM/plex](https://github.com/IBM/plex) | OFL 1.1 |
| Inconsolata | [googlefonts/Inconsolata](https://github.com/googlefonts/Inconsolata) | OFL 1.1 |
| JetBrains Mono | [JetBrains/JetBrainsMono](https://github.com/JetBrains/JetBrainsMono) | OFL 1.1 |
| Red Hat Mono | [RedHatOfficial/RedHatFont](https://github.com/RedHatOfficial/RedHatFont) | OFL 1.1 |
| Roboto Mono | [googlefonts/RobotoMono](https://github.com/googlefonts/RobotoMono) | OFL 1.1 |
| Source Code Pro | [adobe-fonts/source-code-pro](https://github.com/adobe-fonts/source-code-pro) | OFL 1.1 |
| Space Mono | [googlefonts/spacemono](https://github.com/googlefonts/spacemono) | OFL 1.1 |
| Ubuntu Mono | [Ubuntu font family](https://design.ubuntu.com/font) | Ubuntu Font Licence 1.0 |

Menlo is also in the menu. It is not included: it is used only if your computer already has it (macOS).

## Licence

MIT, see [LICENSE](LICENSE). The fonts have their own licences, listed above.
