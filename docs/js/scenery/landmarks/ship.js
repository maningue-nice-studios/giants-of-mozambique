// Cargo ships and the boxes they carry: a hull with its deck, a white house at the back, containers or cranes.
import { K } from './kit.js';
import { lerp } from '../../shared.js';
const { max } = Math;
export const BOX = ['#a8452f', '#2f5f8a', '#4f7a4a', '#c9a13a', '#8a8d90', '#7a3f2f', '#d8d4c8'];
// b: builder, r: random stream, (x, z): the middle, ry: turn, L by B: length and width, load: containers (true) or hatches with cranes
export const ship = (b, r, x, z, ry, L, B, hull, load) => { b.push(x, 0, z, ry); // bow towards +x
  b.set(hull, K.paint, .4); const w = t => B / 2 * (t < .1 ? .8 + 2 * t : t > .8 ? Math.sqrt(max(0, 1 - ((t - .8) / .2) ** 2)) : 1); for (const k of [-1, 1]) b.grid((i, j) => { const t = i / 24, y = lerp(-1, 9 + (t > .85 ? (t - .85) * 20 : 0), j); return [(t - .5) * L + (t > .8 ? j * 4 : 0), y, k * w(t) * (j ? 1 : .92)]; }, 24, 1, { flip: k < 0 }); b.quad([-L / 2, -1, -B * .4], [-L / 2, -1, B * .4], [-L / 2, 9, B * .4], [-L / 2, 9, -B * .4]);
  b.set('#8f4a3c', K.paint, .4); b.grid((i, j) => { const t = i / 24; return [(t - .5) * L + (t > .8 ? 4 : 0), 8, (j ? -1 : 1) * w(t)]; }, 24, 1); b.set('#eeeae0', K.paint, .3); b.box(-L * .40, 8, 0, L * .07, 15, B * .8); b.box(-L * .40, 23, 0, L * .06, 3, B * .98); b.set('#2c3a42', K.glass, 0); b.box(-L * .366, 23.8, 0, .3, 1.3, B * .9); b.set('#c0683a', K.paint, .3); b.box(-L * .44, 8, 0, 6, 19, 7);
  if (load) for (let i = 0; i < L * .66 / 13.4 | 0; i++) { const h = 1 + r() * 4 | 0; for (let y = 0; y < h; y++) for (let j = 0; j < B / 2.6 - 1; j++) { b.set(BOX[r() * 7 | 0], K.sheet, .3); b.box(-L * .33 + 7 + i * 13.4, 9 + y * 2.6, -B / 2 + 2 + j * 2.6, 12.2, 2.55, 2.4); } } else for (let i = 0; i < 4; i++) { b.set('#7d8488', K.paint, .4); b.box(-L * .24 + i * L * .17, 8, 0, L * .12, 2.4, B * .7); if (i < 3) { b.set('#d8b13a', K.paint, .3); b.box(-L * .155 + i * L * .17, 8, 0, 2, 13, 2); b.bar([-L * .155 + i * L * .17, 20, 0], [-L * .155 + i * L * .17 + 15, 25, 0], .5, 5); } } b.pop(); };
