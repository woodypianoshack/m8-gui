// High-resolution glyphs, drawn from a web font at the display's own resolution.
// Sizes are in M8 screen pixels (320x240), one entry per M8 font mode.
// Copyright 2026 Woody Piano Shack
// Released under the MIT licence, https://opensource.org/licenses/MIT

export const LAYOUTS = [
    // cell: character grid, quad: area a glyph may cover, offset: quad position in the cell
    { cell: [8, 10], quad: [8, 12], offset: [-1, 2], cap: 7, baseline: 8, rowOffset: 0, firstRowShift: 0 },
    { cell: [10, 12], quad: [10, 14], offset: [-1, -1], cap: 9, baseline: 10, rowOffset: -3, firstRowShift: 5 }
];

export const FONTS = {
    atkinson: 'Atkinson Hyperlegible Mono',
    azeret: 'Azeret Mono',
    b612: 'B612 Mono',
    cascadia: 'Cascadia Code',
    courier: 'Courier Prime',
    dm: 'DM Mono',
    fira: 'Fira Code',
    hack: 'Hack',
    plex: 'IBM Plex Mono',
    inconsolata: 'Inconsolata',
    jetbrains: 'JetBrains Mono',
    menlo: 'Menlo',
    redhat: 'Red Hat Mono',
    roboto: 'Roboto Mono',
    source: 'Source Code Pro',
    space: 'Space Mono',
    ubuntu: 'Ubuntu Mono'
};

let family = FONTS.jetbrains;
let weight = 400;

// Returns a promise that settles when the font is ready to draw
export function chooseFont(name, newWeight) {
    family = FONTS[name] || FONTS.jetbrains;
    weight = Number(newWeight) || 400;
    return document.fonts.load(`${weight} 16px "${family}"`);
}

// One row of the 94 printable ASCII characters, starting at '!'
export function buildAtlas(layout, scale) {
    const width = Math.round(layout.quad[0] * scale);
    const height = Math.round(layout.quad[1] * scale);
    const canvas = document.createElement('canvas');
    canvas.width = width * 94;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    const setFont = size => ctx.font = `${weight} ${size}px "${family}", monospace`;

    // Size the font so that capital letters are as tall as the originals
    setFont(100);
    setFont(100 * layout.cap * scale / ctx.measureText('H').actualBoundingBoxAscent);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff';
    const baseline = Math.round(layout.baseline * scale);
    for (let i = 0; i < 94; i++) {
        ctx.fillText(String.fromCharCode(33 + i), (i + 0.5) * width, baseline, width);
    }

    return canvas;
}
