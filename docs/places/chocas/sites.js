// The places of the flight to Chocas Mar. How a place is written: js/scenery/landmarks/parts.js
import { K } from '../../js/scenery/landmarks/kit.js';
import { AIRFIELD, STRIP, RUNWAY } from './airfield.js';
import { win, door } from '../../js/scenery/landmarks/homes.js';
const { PI, max } = Math;
export const SITES = [AIRFIELD, STRIP];
export { RUNWAY };
const view = (name, id, xz, size, pts, up = 2) => SITES.push({ name, id, xz, r: 60, far: 6000, reach: 4200, size, points: S => pts.map(([x, z]) => [x, max(up, S.H(x, z) + up), z]) });

// ---------------------------------------------------------------- places that are there already, in the land, the water and the houses
view('sandbanks', 'sandbanks', [600, 20850], 520, [[0, 0], [-260, -60], [270, 60], [60, -150], [-80, 130], [180, 170]], 1);
view('spit', 'spit', [-6300, 18700], 420, [[0, 0], [-150, 10], [220, -60], [120, -20], [60, -110], [200, 20]], 2);
view('chocas', 'chocas', [2960, 23300], 480, [[0, 0], [-40, -260], [40, 260], [-210, 60], [-160, -140], [30, 120]], 4);
view('cabaceira', 'cabaceira', [4900, 28980], 420, [[0, 0], [-220, -20], [230, 80], [60, -140], [-120, -100], [140, 40]], 4);
view('channel', 'channel', [3650, 27700], 480, [[0, 0], [-80, -260], [-60, 260], [220, 60], [-220, 40], [160, -140]], 2);
view('sete_paus', 'sete_paus', [9210, 26900], 420, [[0, 0], [10, -230], [40, 220], [-150, 70], [60, 80], [-40, -60]], 3);

// ---------------------------------------------------------------- the salt pans behind Mossuril: shallow squares with low banks between them. They lie where OpenStreetMap and the satellite picture have them; how many there are, and which of them are dry this morning, is a guess
SITES.push({ name: 'salt_pans', id: 'salt_pans', xz: [-7180, 23860], r: 420, far: 7000, reach: 4200, size: 420, *build(S) {
  const r = S.b.r, A = -.38, at = (u, v) => [u * Math.cos(A) + v * Math.sin(A), -u * Math.sin(A) + v * Math.cos(A)], C = ['#e9e4d8', '#f4f2ec', '#a9b8b4', '#8fa6a6', '#c9b9a4', '#d9c3b6', '#93a79a'];
  S.g.set('#b8a283', K.dirt); for (let v = -170; v <= 170; v += 85) S.g.strip([at(-330, v), at(330, v)], 96, S.H, { edge: 6, lift: .05, step: 14 }); yield; // the bare earth of the banks
  for (let j = 0; j < 4; j++) { for (let i = 0; i < 9; i++) { if (r() < .06) continue; const u = -292 + i * 73, v = -127 + j * 85, w = 58 + r() * 8; S.g.set(C[r() * 7 | 0], K.dirt); S.g.strip([at(u - 32, v), at(u + 32, v)], w, S.H, { edge: 1.2, lift: .4, step: 10 }); } yield; }
  S.b.set('#f7f5ef', K.stone, .1); for (let i = 0; i < 26; i++) { const [x, z] = at(-300 + r() * 600, (i % 5 - 2) * 85 + (r() - .5) * 8), y = S.H(x, z), q = 1 + r() * 1.3; S.b.push(x, y, z); S.b.lathe([[q, -.2], [0, q * .8]], 8); S.b.pop(); } }, // heaps of salt on the banks
  points: S => [[0, 0], [-260, -120], [260, 120], [250, -130], [-250, 130], [40, 90]].map(([x, z]) => [x, S.H(x, z) + 1, z]) });

// ---------------------------------------------------------------- the church of Nossa Senhora dos Remedios in Cabaceira Grande, 1579, restored in 1765 and still in use (mossuriloficial.com): one nave, a square chancel, a porch in front with a small tower for two bells over it, all limewashed. Its place and size: OpenStreetMap; heights are a guess
SITES.push({ name: 'church', id: 'church', xz: [2424, 26896], r: 60, far: 6000, reach: 3600, size: 34, *build(S) {
  const b = S.b, g = max(2, S.H(0, 0)), W = '#fbf8f0', TILE = '#a5543f'; S.g0 = g; b.push(0, g, 0, .083); // the front looks west, the chancel east
  b.set('#cfc5ad', K.stone, .6); b.box(0, -1.5, 0, 37, 1.8, 15); b.set(W, K.wall, .22); b.box(-1, 0, 0, 23, 8.4, 11); b.box(14, 0, 0, 8.4, 7, 8.4); b.box(3, 0, -8, 11, 4.4, 5.4); yield;
  b.set(TILE, K.tile, .5); b.gable(-1, 8.4, 0, 23.4, 11, 3.4, { over: .5 }); b.hip(14, 7, 0, 8.4, 8.4, 3, { over: .4 }); b.box(3, 4.4, -8.2, 11.6, .35, 6, { tz: .9 }); yield;
  b.set(W, K.wall, .22); b.box(-14.6, 0, 0, 5, 9.4, 12); b.box(-14.6, 9.4, 0, 4.6, 1.6, 8, { tz: .6 }); for (const k of [-1, 1]) b.box(-14.6, 9.4, k * 5.3, 1, 2.2, 1, { tx: .2, tz: .2 }); // the porch and its gable
  for (const k of [-1.9, 0, 1.9]) b.box(-14.6, 11, k, 1.6, 3.6, .8); b.box(-14.6, 14.6, 0, 2, .8, 5.2); b.box(-14.6, 15.4, 0, 1.8, 1.5, 3.6, { tz: .1 }); b.set('#5a4b2f', K.gloss, .3); for (const k of [-.95, .95]) { b.push(-14.6, 12.2, k); b.lathe([[.5, 0], [.36, .5], [.2, 1]], 8); b.pop(); } b.set('#d9d4c4', K.paint, .2); b.box(-14.6, 16.9, 0, .2, 1.9, .2); b.box(-14.6, 17.8, 0, .2, .2, 1.1); yield;
  b.set('#574a3a', K.paint, 0); for (const k of [-3.6, 3.6]) b.box(-17.13, 0, k, .1, 3.6, 2); door(b, -17.13, 0, 0, 2.5, 4.4, 3, '#5a3a24'); win(b, -17.13, 6.9, 0, 1.2, 1.9, 3, { frame: '#cfc5ad' }); for (let i = 0; i < 4; i++) for (const k of [0, 2]) if (!(k && i > 1)) win(b, -9 + i * 5.2, 5.3, (k ? -1 : 1) * 5.53, 1, 1.7, k, { frame: '#8a7f6c' }); b.pop(); yield;
  S.g.set('#ddcfae', K.dirt); S.g.patch(-22, 2, 26, 20, S.H, { inner: .5, cover: .8 }); },
  points: S => [[-14, S.g0 + 16, 0], [-14, S.g0 + 5, 5], [0, S.g0 + 11, 0], [17, S.g0 + 7, 0], [16, S.g0 + 2, 4], [-5, S.g0 + 2, 6]] });

// ---------------------------------------------------------------- the summer palace of the governors, 1765, later the school for sailors (mossuriloficial.com, jnomade.org). Fig trees grow in its walls. Plan: OpenStreetMap; two storeys, colours, windows and the terrace are a guess
SITES.push({ name: 'palace', id: 'palace', xz: [2016, 27081], r: 60, far: 6000, reach: 3400, size: 30, *build(S) {
  const b = S.b, r = b.r, g = max(2, S.H(0, 0)), W = '#e3d3ae'; S.g0 = g; b.push(0, g, 0, .84);
  b.set(W, K.wall, .9); b.box(0, -1.5, 0, 25, 10.2, 22); b.set('#bdb096', K.stone, .7); b.box(0, 8.7, 0, 25.8, .6, 22.8); b.set('#cfc4aa', K.concrete, .7); b.box(0, 9.3, 0, 24, .2, 21); b.set(W, K.wall, .9); for (const [x, z, w, d] of [[0, 11, 25, .5], [0, -11, 25, .5], [12.3, 0, .5, 22], [-12.3, 0, .5, 22]]) b.box(x, 9.3, z, w, 1, d); yield;
  for (const y of [2, 6.2]) for (let i = 0; i < 5; i++) { for (const k of [0, 2]) win(b, -9.6 + i * 4.8, y, (k ? -1 : 1) * 11.03, 1.3, 2.2, k, { frame: '#f1ebdc' }); for (const k of [1, 3]) if (i < 4) win(b, (k === 1 ? 1 : -1) * 12.53, y, -7.5 + i * 5, 1.3, 2.2, k, { frame: '#f1ebdc' }); } yield;
  b.set(W, K.wall, .8); b.box(0, 0, 14.6, 14, 4.2, 7); b.set('#bdb096', K.stone, .5); b.box(0, 4.2, 14.6, 14.6, .4, 7.6); b.set('#4a4036', K.paint, 0); for (let i = 0; i < 4; i++) b.box(-5.1 + i * 3.4, 0, 18.13, 2, 3.1, .1); b.set(W, K.wall, .8); b.box(0, 4.6, 18, 14, .8, .4); yield; // the terrace over an arcade
  for (const [x, z, h] of [[-12.4, 11, 6.6], [12.5, -6, 8.4], [4, -11.2, 7.4]]) { b.set('#8d8371', K.paint, .4); for (let i = 0; i < 5; i++) b.bar([x + (r() - .5) * .4, h, z], [x * 1.03 + (r() - .5) * 2.4, r() * 1.5, z * 1.03 + (r() - .5) * 2.4], .1, 4); b.set('#3f5a2c', K.leaf ?? K.paint, .7); for (let i = 0; i < 7; i++) { b.push(x * 1.05 + (r() - .5) * 3, h + (r() - .2) * 2.6, z * 1.05 + (r() - .5) * 3, r() * 3); b.lathe([[0, -.9], [1.1, -.3], [1.2, .3], [0, 1]], 7); b.pop(); } } b.pop(); // the figs in the walls
  yield; S.g.set('#d8c8a4', K.dirt); S.g.patch(8, 22, 26, 22, S.H, { inner: .5, cover: .7 }); },
  points: S => [[0, S.g0 + 9, 0], [-14, S.g0 + 8, 0], [14, S.g0 + 8, 2], [0, S.g0 + 8, 15], [8, S.g0 + 2, 14], [-9, S.g0 + 2, 12]] });

export const KEEP = { salt_pans: [[-170, -60, 150], [0, 0, 170], [170, 60, 150], [-280, -110, 90], [280, 110, 90]], airfield: AIRFIELD.keep, strip: STRIP.keep, church: [[-8, 0, 16], [8, 0, 16], [-28, 4, 14]], palace: [[0, 0, 19], [10, 16, 14]] };
