// A concrete building that has stood empty for half a century: slabs, posts and what is left of its walls. First made for the hotel of Santa Carolina.
import { K } from './kit.js';
import { mixHex } from './homes.js';
// a shell of slabs, posts and thin walls: L along x, W deep, its rooms open to both sides. missing: how much of the walls has gone
export function shell(b, r, L, W, floors, { bay = 4.2, h = 3.1, missing = .35, roof = false } = {}) {
  const n = Math.round(L / bay), w = L / n, wall = ['#e3d8c2', '#ddcfb4', '#e8dfcb', '#d5c6aa'], paint = ['#a3c0ba', '#dcae97', '#e4d290', '#b3c6d2'];
  for (let f = 0; f <= floors; f++) { b.set(f === floors ? '#b3a994' : '#c6bca7', K.concrete, .5); b.box(0, f * h - (f ? .22 : 1.6), 0, L + (f ? 1.6 : .4), f ? .22 : 1.62, W + (f && f < floors ? 2.6 : f ? 1.2 : 1)); }
  for (let f = 0; f < floors; f++) { const y = f * h; b.set('#c4baa5', K.concrete, .5); for (let i = 0; i <= n; i++) for (const s of [-1, 0, 1]) b.box(-L / 2 + i * w, y, s * (W / 2 - .2), .34, h - .2, .34);
    for (let i = 0; i <= n; i++) if (i === 0 || i === n || r() > .18) { b.set(paint[r() * 4 | 0], K.wall, .5); b.box(-L / 2 + i * w, y, 0, .16, h - .22, W - .6); } // the walls between the rooms still have their colours
    for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const x = -L / 2 + (i + .5) * w, z = s * (W / 2 - .15), k = r(); b.set(mixHex(wall[r() * 4 | 0], '#6f6656', .05 + .25 * r()), K.wall, .5); if (k < missing) { if (r() < .6) b.box(x, y, z, w - .3, .5 + .5 * r(), .16); } else { b.box(x, y, z, w - .3, .95, .16); b.box(x, y + 2.45, z, w - .3, h - 2.67, .16); const q = .25 + .3 * r(); b.box(x - (w - .3) / 2 * (1 - q), y + .95, z, (w - .3) * q, 1.5, .16); }
      if (f && r() < .6) { b.set('#8d8474', K.rust, .7); b.box(x, y + .95, s * (W / 2 + 1.15), w - .2, .06, .05); b.box(x, y + .5, s * (W / 2 + 1.15), w - .2, .04, .04); } } }
  if (roof) { b.set('#8a5f4a', K.rust, .8); b.gable(0, floors * h, 0, L + .6, W + .6, 2.1, { over: .4, thick: .1 }); }
}
