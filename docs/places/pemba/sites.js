// The places of the flight at Pemba. How a place is written: js/scenery/landmarks/parts.js
import { K } from '../../js/scenery/landmarks/kit.js';
import { AIRFIELD, RUNWAY } from './airfield.js';
import { win, door } from '../../js/scenery/landmarks/homes.js';
import { ship, BOX } from '../../js/scenery/landmarks/ship.js';
import { baobabs } from '../../js/scenery/landmarks/baobab.js';
const { PI, max, sin, cos } = Math;
export const SITES = [AIRFIELD];
export { RUNWAY };
const view = (name, id, xz, size, pts, up = 2) => SITES.push({ name, id, xz, r: 60, far: 6000, reach: 4200, size, points: S => pts.map(([x, z]) => [x, max(up, S.H(x, z) + up), z]) });

// ---------------------------------------------------------------- places that are there already, in the land, the water and the houses
view('lagoon', 'lagoon', [8900, 15900], 600, [[0, 0], [-250, -250], [240, 260], [180, -200], [-200, 220], [60, 60]], 1);
view('lagoon_south', 'lagoon', [8900, 19500], 600, [[0, 0], [-250, -250], [240, 260], [180, -200], [-200, 220], [60, 60]], 1);
view('wimbe', 'wimbe', [7900, 4250], 520, [[0, 0], [-260, 110], [270, -80], [-60, 170], [140, 120], [-120, -60]], 3);
view('paquitequete', 'paquitequete', [480, 3150], 420, [[0, 0], [-200, 130], [190, -140], [100, 120], [-40, 190], [60, -90]], 4);
view('cape', 'cape', [3300, -1000], 520, [[0, 0], [260, 200], [-240, -160], [160, -240], [-60, 240], [60, 60]], 6);
view('mangroves', 'mangroves', [-4300, 8300], 560, [[0, 0], [-220, -260], [230, 250], [-250, 120], [160, -160], [30, 100]], 3);

// ---------------------------------------------------------------- the lighthouses. Height, shape and colours: ibiblio.org/lighthouse/mozn.htm; their places: OpenStreetMap
// Ponta Maunhane, on the corner where the coast turns south: a white post of twelve metres on a square tower, with a black band
SITES.push({ name: 'light_maunhane', id: 'light_maunhane', xz: [12090, 4600], r: 60, far: 6000, reach: 3400, size: 13, *build(S) {
  const b = S.b, g = max(2, S.H(0, 0)), W = '#f3f1ea'; S.g0 = g; b.push(0, g, 0, .3); b.set(W, K.wall, .3); b.box(0, -1.5, 0, 4.4, 6, 4.4); b.set('#dcd8cc', K.concrete, .3); b.box(0, 4.5, 0, 5, .35, 5); b.set(W, K.paint, .3); b.lathe([[.95, 4.8], [.72, 13.6]], 14); b.set('#26262a', K.paint, .2); b.lathe([[.86, 11.6], [.82, 13.3]], 14); b.set('#dcd8cc', K.concrete, .3); b.lathe([[0, 13.5], [1.3, 13.5], [1.3, 13.8], [0, 13.8]], 14);
  b.set('#cfe0e4', K.glass, 0); b.lathe([[.42, 13.8], [.42, 14.8]], 10); b.set('#26262a', K.paint, .2); b.lathe([[.55, 14.8], [0, 15.4]], 10); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; b.bar([sin(a) * 1.2, 13.8, cos(a) * 1.2], [sin(a) * 1.2, 14.8, cos(a) * 1.2], .03, 3); } door(b, 0, 0, 2.23, .9, 2, 0, '#5a4a3a'); b.pop(); yield;
  b.push(-13, S.H(-13, 6), 6, .3); b.set('#e6dfcd', K.wall, .7); b.box(0, -.8, 0, 9, 3.8, 6); b.set('#9aa0a0', K.sheet, .5); b.gable(0, 3, 0, 9.4, 6, 1.2, { over: .4 }); win(b, -2, 1.5, 3.03, .9, 1.1, 0); door(b, 1.6, 0, 3.03, .9, 2, 0); b.pop(); S.g.set('#d3a981', K.dirt); S.g.patch(-6, 3, 18, 13, S.H, { inner: .5, cover: .7 }); },
  points: S => [[0, S.g0 + 15, 0], [0, S.g0 + 11, 0], [0, S.g0 + 7, 0], [0, S.g0 + 1, 0], [-9, S.g0 + 2, 5], [3, S.g0 + 4, 0]] });
// Ponta Said Ali, across the mouth of the bay: a short round tower, black with one white band, on a massive white base
SITES.push({ name: 'light_ali', id: 'light_ali', xz: [3844, -227], r: 40, far: 5000, reach: 3000, size: 9, *build(S) {
  const b = S.b, g = max(2, S.H(0, 0)); S.g0 = g; b.push(0, g, 0, .5); b.set('#f1eee5', K.wall, .6); b.box(0, -2, 0, 5.6, 5.4, 5.6); b.box(0, 3.4, 0, 6.2, .4, 6.2); b.set('#2a2a2d', K.paint, .3); b.lathe([[1, 3.8], [.95, 8.2]], 14); b.set('#f1eee5', K.paint, .3); b.lathe([[1.06, 5.4], [1.05, 6.6]], 14); b.set('#2a2a2d', K.paint, .3); b.lathe([[0, 8.2], [1.25, 8.2], [1.25, 8.4], [0, 8.4]], 14); b.set('#7fc49a', K.glass, 0); b.lathe([[.4, 8.4], [.4, 9.2]], 10); b.set('#2a2a2d', K.paint, .3); b.lathe([[.5, 9.2], [0, 9.7]], 10); b.pop(); yield; S.g.set('#cdb48c', K.dirt); S.g.patch(0, 0, 9, 8, S.H, { inner: .5, cover: .8 }); },
  points: S => [[0, S.g0 + 9.5, 0], [0, S.g0 + 6, 0], [-3, S.g0 + 3, 3], [3, S.g0 + 3, -3], [3, S.g0 + .5, 3], [-3, S.g0 + .5, -3]] });
// Ponta Mepira, at the point of the old town: a red post on a small white house
SITES.push({ name: 'light_mepira', xz: [661, 3581], r: 30, far: 3600, *build(S) { const b = S.b, g = max(2, S.H(0, 0)); b.push(0, g, 0, .3); b.set('#f1eee5', K.wall, .5); b.box(0, -1, 0, 4, 4, 4); b.set('#b3392c', K.paint, .3); b.lathe([[.5, 3], [.42, 9], [0, 9]], 10); b.lathe([[0, 9], [.9, 9], [.9, 9.2], [0, 9.2]], 10); b.pop(); } });

// ---------------------------------------------------------------- the harbour on the quiet side of the town: a jetty with a head of concrete, and a long narrow one. They lie where the satellite sees them; the ship and the boxes of this morning are invented
{ const C = [1290, 3960]; SITES.push({ name: 'harbour', id: 'harbour', xz: C, r: 320, far: 8000, reach: 4600, size: 260, *build(S) {
  const b = S.b, r = b.r, pier = (x0, z0, x1, z1, w) => { const l = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(x1 - x0, z1 - z0); b.set('#b1ab9e', K.concrete, .6); b.push((x0 + x1) / 2 - C[0], 0, (z0 + z1) / 2 - C[1], a); b.box(0, 2.2, 0, w, .9, l); b.set('#8d877b', K.concrete, .7); for (let u = -l / 2 + 4; u < l / 2; u += 11) for (const k of [-1, 1]) b.box(k * w * .36, -4, u, .9, 6.4, .9); b.pop(); };
  pier(1180, 3850, 1180, 3994, 7); pier(1024, 3978, 1212, 4016, 19); yield; pier(1436, 3800, 1436, 4052, 7); pier(1431, 4050, 1431, 4172, 17); yield;
  ship(b, r, 1120 - C[0], 4021 - C[1], -.2, 122, 20, '#7a3a2f', false); yield; ship(b, r, 1410 - C[0], 4108 - C[1], PI / 2, 74, 13, '#2f4c66', true); yield;
  for (let i = 0; i < 40; i++) { const x = 1200 + 13.4 * (r() * 10 | 0), z = 3868 + 3.2 * (r() * 13 | 0), h = 1 + r() * 3 | 0, y = max(2.4, S.H(x - C[0], z - C[1])); b.push(x - C[0], y - .2, z - C[1], 0); for (let k = 0; k < h; k++) { b.set(BOX[r() * 7 | 0], K.sheet, .3); b.box(0, k * 2.6, 0, 12.2, 2.55, 2.4); } b.pop(); if (i % 20 === 19) yield; }
  b.set('#c9c5ba', K.wall, .5); for (const [x, z, w, d] of [[1420, 3782, 100, 26], [1545, 3870, 52, 60]]) { const y = max(2, S.H(x - C[0], z - C[1])); b.set('#d3cec0', K.wall, .6); b.box(x - C[0], y - 1, z - C[1], w, 7.5, d); b.set('#a7adae', K.sheet, .4); b.gable(x - C[0], y + 6.5, z - C[1], w, d, 3, { over: .4 }); }
  S.g.set('#b8ab95', K.dirt); S.g.strip([[1100 - C[0], 3870 - C[1]], [1520 - C[0], 3850 - C[1]]], 64, S.H, { edge: 5, lift: .07, step: 12 }); },
  points: () => [[-270, 6, 18], [150, 6, 210], [150, 4, -150], [-110, 14, 40], [-20, 6, -80], [120, 8, 100]] }); }

// ---------------------------------------------------------------- baobabs. That they stand by these beaches is known; which ones, and exactly where, is a guess. One of them carries a terrace, as a traveller saw it (got2globe.com)
SITES.push(baobabs('baobab_wimbe', [8640, 4010], [[8640, 4010, 17, 2.9], [8600, 4050, 13, 2.1], [8725, 4035, 15, 2.5]], 'baobab_wimbe'), baobabs('baobab_maringanha', [11640, 7300], [[11640, 7300, 16, 2.7], [11600, 7370, 14, 2.2]], 'baobab_maringanha'), baobabs('baobab_chuiba', [9930, 10950], [[9930, 10950, 18, 3.1], [9870, 11010, 13, 2]], 'baobab_maringanha'),
  baobabs('baobab_murrebue', [7900, 20450], [[7900, 20450, 19, 3.4], [7850, 20560, 14, 2.3], [7960, 20330, 16, 2.6], [7820, 20380, 12, 1.9]], 'baobab_murrebue'), baobabs('baobab_murrebue2', [7850, 23300], [[7850, 23300, 17, 3], [7910, 23180, 15, 2.4]], 'baobab_murrebue'), baobabs('baobab_north', [7880, 13650], [[7880, 13650, 18, 3], [7830, 13760, 13, 2.1], [7950, 13560, 15, 2.4]], 'baobab_murrebue'), baobabs('baobab_cape', [2930, -2160], [[2930, -2160, 17, 2.8], [3005, -2205, 14, 2.2]], 'baobab_cape'));
{ const t = SITES.find(s => s.name === 'baobab_wimbe'), old = t.build; t.build = function* (S) { yield* old(S); const b = S.b, [u, y, v, h] = S.trees[0], e = y + h * .5; b.push(u, e, v, .4); b.set('#7d5b3a', K.wood, .5); b.box(0, 0, 0, 5.6, .2, 5.6); for (const [x, z, w, d] of [[0, 2.7, 5.6, .1], [0, -2.7, 5.6, .1], [2.7, 0, .1, 5.6], [-2.7, 0, .1, 5.6]]) b.box(x, .95, z, w, .1, d); for (const x of [-2.7, 0, 2.7]) for (const z of [-2.7, 2.7]) b.box(x, .2, z, .1, .8, .1); b.pop(); const f = 1.6; for (let i = 0; i < 12; i++) b.bar([u + 3.4, y + i / 12 * h * .5, v + f], [u + 3.4, y + i / 12 * h * .5, v + f + .8], .05, 3); for (const k of [0, .8]) b.bar([u + 3.9, y, v + f + k], [u + 2.8, e, v + f + k], .06, 3); }; } // the terrace, and a ladder to it

const disc = (o, list, r) => list.map(([x, z, q]) => [x - o[0], z - o[1], q ?? r]);
export const KEEP = { airfield: AIRFIELD.keep, light_maunhane: [[0, 0, 9], [-13, 6, 9]], light_ali: [[0, 0, 9]], light_mepira: [[0, 0, 6]], harbour: [[-90, -80, 46], [-10, -80, 60], [70, -90, 60], [130, -170, 60], [255, -90, 50], [150, -100, 60]], baobab_wimbe: disc([8640, 4010], [[8640, 4010], [8600, 4050], [8725, 4035]], 12), baobab_maringanha: [[0, 0, 12], [-40, 70, 10]], baobab_chuiba: [[0, 0, 12], [-60, 60, 10]], baobab_murrebue: [[0, 0, 12], [-50, 110, 10], [60, -120, 10], [-80, -70, 9]], baobab_murrebue2: [[0, 0, 12], [60, -120, 10]], baobab_north: [[0, 0, 12], [-50, 110, 9], [70, -90, 10]], baobab_cape: [[0, 0, 12], [70, -80, 10]] };
