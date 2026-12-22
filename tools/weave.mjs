// Draws the woven strips in img/weave/. Usage: node tools/weave.mjs
// Each motif is a small grid of threads, like the supplementary-weft patterns on the border of a Lao sinh (woven skirt).
// The patterns are our own, made in that spirit; they do not copy a named traditional design.
import fs from 'fs';
import path from 'path';
const OUT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../img/weave');
const abs = Math.abs;

// Motifs: a function of (x, y) counted from the centre of the tile. 1 = main thread, 2 = accent thread, 0 = ground.
export const MOTIFS = {
  diamond: { w: 18, h: 17, f: (x, y) => { const d = abs(x) + abs(y); return d === 8 || d === 7 ? 1 : d === 4 ? 2 : d <= 1 ? 1 : d >= 13 ? 2 : 0; } },
  hooks: { w: 20, h: 17, f: (x, y) => { const a = abs(x), b = abs(y); if (a + b === 4 || a + b <= 1) return 2; if (a + b === 6) return 1; if (b === 6 && a >= 1 && a <= 6) return 1; if (a === 7 && b >= 2 && b <= 6) return 1; if (b === 2 && a >= 7 && a <= 9) return 1; if (b === 8 && a <= 3) return 1; if (b === 4 && a === 5) return 1; return 0; } },
  naga: { w: 24, h: 17, f: (x, y) => { const z = 6 - abs(abs(x) - 6) * 2 * 6 / 12; const t = Math.round((x < 0 ? 1 : -1) * z); if (abs(y - t) <= 1) return 1; if (abs(y - t) === 3) return 2; return 0; } },
  star: { w: 18, h: 17, f: (x, y) => { const a = Math.max(abs(x), abs(y)), b = Math.min(abs(x), abs(y)); if (b >= 1 && a - b >= 1 && b <= 8 - a && a <= 7) return 1; if (a === b && a >= 5 && a <= 7) return 2; if (abs(x) === 8 && abs(y) <= 1) return 2; return 0; } },
  river: { w: 16, h: 17, f: (x, y) => { const s = [0, 1, 2, 3, 3, 3, 2, 1, 0, -1, -2, -3, -3, -3, -2, -1][(x + 16) % 16]; const r = y - s; return r === 0 || r === -5 || r === 5 ? 1 : r === -2 || r === 3 ? 2 : 0; } },
  steps: { w: 18, h: 17, f: (x, y) => { const up = y + 8, a = abs(x), lim = 9 - Math.ceil((up + 1) / 2); if (a === lim || a === lim - 1) return 1; if (a <= lim - 4) return 2; if (a >= lim + 3 && up % 2 === 0) return 2; return 0; } },
};
export const COLOURS = { // ground, main, accent, edge
  p1: ['steps', '#b9791a', '#fff3d6', '#8e2f2a', '#5d3a12'], p2: ['star', '#4d7a43', '#f7f0d9', '#e3b04b', '#2b4a2c'],
  p3: ['naga', '#a83a33', '#fbe9d0', '#e9b04a', '#5c1d22'], p4: ['diamond', '#2f3c78', '#f6ecd6', '#d9574a', '#1b2350'],
  p5: ['hooks', '#743d6d', '#f8e8dc', '#e6b155', '#41203f'], p6: ['river', '#24707a', '#eef3e2', '#e8b04b', '#123f49'],
  hem: ['diamond', '#2b2f5e', '#f3e6c8', '#c8503f', '#9d352e'], pale: ['diamond', '#fbf6ec', '#e3d3b6', '#e9c9b5', '#eadfca'],
};
const T = 4; // px per thread
function strip([name, ground, main, accent, edge]) {
  const m = MOTIFS[name], H = m.h + 10; let g = '';
  const px = (x, y, c, w = 1) => `<path fill="${c}" d="M${x * T} ${y * T}h${w * T}v${T}h${-w * T}z"/>`;
  for (let y = 0; y < m.h; y++) { // runs of the same thread become one rectangle
    let run = 0, last = 0;
    for (let x = 0; x <= m.w; x++) { const v = x < m.w ? m.f(x - Math.floor(m.w / 2), y - 8) : -1; if (v !== last) { if (last > 0) g += px(x - run, y + 5, last === 1 ? main : accent, run); run = 0; last = v; } run++; }
  }
  for (const y of [1, H - 2]) for (let x = 0; x < m.w; x += 2) g += px(x, y, main);
  for (const y of [3, H - 4]) g += px(0, y, accent, m.w);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${m.w * T}" height="${H * T}" viewBox="0 0 ${m.w * T} ${H * T}" shape-rendering="crispEdges"><path fill="${ground}" d="M0 0h${m.w * T}v${H * T}h-${m.w * T}z"/><path fill="${edge}" d="M0 0h${m.w * T}v${T}h-${m.w * T}zM0 ${(H - 1) * T}h${m.w * T}v${T}h-${m.w * T}z"/>${g}</svg>`;
}
fs.mkdirSync(OUT, { recursive: true });
for (const [k, v] of Object.entries(COLOURS)) fs.writeFileSync(`${OUT}/${k}.svg`, strip(v));
console.log(Object.keys(COLOURS).join(' '));
