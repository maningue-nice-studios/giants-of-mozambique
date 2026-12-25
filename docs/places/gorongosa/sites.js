// The places of the flight over Gorongosa. How a place is written: js/scenery/landmarks/parts.js
import { K } from '../../js/scenery/landmarks/kit.js';
import { AIRFIELD, RUNWAY } from './airfield.js';
import { AT, COLONY, TREES } from './colony.js';
import { win, door } from '../../js/scenery/landmarks/homes.js';
import { rng } from '../../js/shared.js';
const { PI, max, sin, cos } = Math;
export const SITES = [AIRFIELD];
export { RUNWAY };
const view = (name, id, xz, size, pts, up = 2) => SITES.push({ name, id, xz, r: 60, far: 6000, reach: 4200, size, points: S => pts.map(([x, z]) => [x, max(up, S.H(x, z) + up), z]) });

// ---------------------------------------------------------------- places that are there already, in the land, the water and the houses
view('urema_west', 'urema', [-6100, -4300], 900, [[0, 0], [-380, -420], [360, 420], [300, -380], [-320, 380], [80, 90]], 1);
view('urema_north', 'urema', [2600, -8300], 900, [[0, 0], [-420, -300], [420, 300], [320, -340], [-320, 340], [80, 90]], 1);
view('urema_east', 'urema', [9900, -4200], 900, [[0, 0], [-420, -380], [360, 420], [320, -380], [-340, 380], [80, 90]], 1);
view('urema_south', 'urema', [2600, -900], 900, [[0, 0], [-420, -300], [420, 300], [320, -340], [-320, 340], [80, 90]], 1);
view('floodplain_west', 'floodplain', [-7250, -5000], 700, [[0, 0], [-260, -320], [240, 330], [220, -300], [-240, 300], [60, 70]], 2);
view('floodplain_north', 'floodplain', [-1900, -8700], 700, [[0, 0], [-320, -200], [320, 200], [240, -260], [-240, 260], [60, 70]], 2);
view('floodplain_delta', 'floodplain', [5000, -11600], 700, [[0, 0], [-320, -200], [320, 200], [240, -260], [-240, 260], [60, 70]], 2);
view('pungue_bend', 'pungue', [-9700, 8900], 600, [[0, 0], [-280, 60], [280, 40], [-140, -80], [160, 120], [40, 20]], 2);
view('pungue_sand', 'pungue', [-11500, 9500], 600, [[0, 0], [-240, -160], [260, -200], [-60, 200], [120, 120], [40, 20]], 2);
view('vinho', 'vinho', [-10550, 10350], 420, [[0, 0], [-200, 130], [190, -140], [100, 120], [-40, 190], [60, -90]], 4);
view('chitengo', 'chitengo', [-9640, 7080], 260, [[0, 0], [-110, -90], [100, 80], [40, 110], [-60, 90], [30, -40]], 4);

// ---------------------------------------------------------------- the Lion House, on the plain of the Mussicadzi: built about 1940 as the first camp for visitors, given up because of the floods, and kept by the lions
// Outline of nine metres by eight and a half: Overture Maps, the building nearest to where the maps put the Lion House. From the sources: a flat roof with a view, restored in 2026, a spiral staircase, a small museum below. Height, openings and which corner has the stairs are guesses. The lions on the roof are in place.js (herds)
SITES.push({ name: 'lion_house', id: 'lion_house', xz: [-7051, -1241], r: 40, far: 6500, reach: 3600, size: 12, *build(S) {
  const b = S.b, g = S.H(0, 0), W = '#ddd6c6', D = '#4a4038'; S.g0 = g; b.push(0, g, 0, 0);
  b.set('#b9b1a2', K.concrete, .8); b.box(0, -1.2, 0, 10.2, 1.5, 9.6); // a low plinth
  b.set(W, K.wall, .8); const t = .3, X = 4.5, Z = 4.2, h = 3.3, y = .3; for (const [x, z, w, d] of [[-X + t / 2, 0, t, Z * 2], [X - t / 2, 0, t, Z * 2], [0, -Z + t / 2, X * 2, t]]) b.box(x, y, z, w, h, d); for (const x of [-X + .35, -1.55, 1.55, X - .35]) b.box(x, y, Z - .2, .45, h, .4); // open to the plain on one side, like a porch
  b.box(0, y + h - .45, Z - .2, X * 2, .45, .4); b.box(-1.2, y, .4, .25, h, Z * 1.4); // a lintel, and one wall inside
  for (const [x, z, f] of [[-2.4, -Z - .02, PI], [2.4, -Z - .02, PI], [-X - .02, 1.4, -PI / 2], [-X - .02, -1.8, -PI / 2], [X + .02, -1.6, PI / 2], [X + .02, 1.6, PI / 2]]) { b.set(D, K.paint, 0); const c = cos(f), s = sin(f); b.quad([x - .6 * c, y + 1, z + .6 * s], [x + .6 * c, y + 1, z - .6 * s], [x + .6 * c, y + 2.3, z - .6 * s], [x - .6 * c, y + 2.3, z + .6 * s]); } // windows without glass
  b.set('#cfc8b8', K.concrete, .6); b.box(0, y + h, 0, X * 2 + .9, .28, Z * 2 + .9); yield; // the flat roof: 3.6 metres above the plinth's foot
  // the spiral staircase on the south-east corner
  const sx = X + 1.35, sz = Z - 1.2; b.set('#a79f90', K.concrete, .7); for (let i = 0; i < 17; i++) { const a = i / 17 * PI * 2.6 + 2.2, hh = .2 + i * .215; b.push(sx, hh, sz, a); b.box(.6, 0, 0, 1.05, .09, .42); b.pop(); } b.push(sx, 0, sz); b.lathe([[.14, 0], [.14, 4.7]], 8); b.pop();
  b.set('#6b625a', K.paint, .3); b.tube(Array.from({ length: 18 }, (_, i) => { const a = i / 17 * PI * 2.6 + 2.2; return [sx + cos(a) * 1.1, 1.1 + i * .215, sz - sin(a) * 1.1]; }), .025, 4); b.pop(); yield;
  S.g.set('#a89468', K.dirt); S.g.patch(1, 1, 13, 11, S.H, { inner: .4, cover: .7 }); S.g.patch(6, 9, 8, 6, S.H, { inner: .3, cover: .6 }); },
  points: S => [[0, S.g0 + 3.8, 0], [-4.8, S.g0 + 3.4, 4.5], [4.8, S.g0 + 3.4, -4.5], [4.8, S.g0 + .4, 4.4], [-4.6, S.g0 + .4, -4.4], [5.9, S.g0 + 4, 3]] });

// ---------------------------------------------------------------- the Hippo House on the south shore: the bar of the 1960s with its platform over the lake, long deserted. The outline and its name: OpenStreetMap; two storeys, balcony and windows without glass: a traveller's report; the rest is a guess
SITES.push({ name: 'hippo_house', id: 'hippo_house', xz: [7779, -65], r: 40, far: 5000, reach: 3200, size: 14, *build(S) {
  const b = S.b, g = S.H(0, 0); S.g0 = g; b.push(.3, g, -.2, .05); b.set('#b5ad9d', K.concrete, .9); b.box(0, -1.4, 0, 12.6, 1.7, 11.6); b.set('#cfc6b2', K.wall, .95);
  for (const [x, z, w, d] of [[-5.6, 1.2, .3, 8.4], [5.6, 1.2, .3, 8.4], [0, 5.3, 11.5, .3]]) b.box(x, .3, z, w, 6.2, d); for (const x of [-5.6, -1.9, 1.9, 5.6]) for (const z of [-5.2, -3]) b.box(x, .3, z, .34, 6.2, .34);
  b.set('#c2baa9', K.concrete, .8); b.box(0, 3.3, 0, 12, .26, 11.2); b.box(0, 6.5, 0, 12.6, .28, 11.8); // the platform, and the roof over it
  for (const x of [-3.4, 0, 3.4]) for (const y of [1.2, 4.3]) { b.set('#3f3830', K.paint, 0); b.quad([x + .8, y, 5.47], [x - .8, y, 5.47], [x - .8, y + 1.3, 5.47], [x + .8, y + 1.3, 5.47]); b.quad([x - .8, y, 5.13], [x + .8, y, 5.13], [x + .8, y + 1.3, 5.13], [x - .8, y + 1.3, 5.13]); }
  b.set('#7a4a35', K.rust, .6); for (const y of [4.1, 4.55]) b.bar([-5.8, y, -5.4], [5.8, y, -5.4], .035, 4); for (let i = 0; i < 14; i++) b.bar([-5.8 + i * .892, 3.5, -5.4], [-5.8 + i * .892, 4.55, -5.4], .025, 4); // the iron balcony, towards the lake
  b.pop(); yield; S.g.set('#9b8a62', K.dirt); S.g.patch(0, 4, 12, 10, S.H, { inner: .3, cover: .6 }); },
  points: S => [[0, S.g0 + 7, 0], [-6, S.g0 + 6.4, -5.4], [6, S.g0 + 6.4, 5.4], [6, S.g0 + 1, -5.4], [-6, S.g0 + 1, 5.4], [0, S.g0 + 4, -5.4]] });

// ---------------------------------------------------------------- the stork trees: drowned trees in the shallows, white with droppings and full of nests. The colony is real (1,040 nests in 127 trees, April 2025); which trees, is a guess
SITES.push({ name: 'stork_trees', id: 'stork_trees', xz: AT, r: 100, far: 5000, reach: 3400, size: 110, *build(S) {
  const b = S.b, R = rng(33); for (const [x, z, h, r, twigs] of TREES) { const bark = ['#9d9486', '#b0a898', '#8a8073'][R() * 3 | 0], f = h * .36, fx = x + (R() - .5) * .8, fz = z + (R() - .5) * .8, bar = (p, q, w, n = 5) => { b.set(bark, K.paint, .8); b.bar(p, q, w, n); };
    bar([x, -1.2, z], [fx, f + .1, fz], .21, 7); // the trunk, then arms that part twice, and twigs that end in a nest or in leaves
    const arms = Array.from({ length: 5 }, (_, i) => { const a = i / 5 * PI * 2 + R(), d = r * (.13 + .08 * R()); return [fx + sin(a) * d, f + (h - f) * (.42 + .16 * R()), fz + cos(a) * d]; }); for (const m of arms) bar([fx, f, fz], m, .12);
    twigs.forEach((q, i) => { const m = arms.reduce((a, c) => (c[0] - q[0]) ** 2 + (c[2] - q[2]) ** 2 < (a[0] - q[0]) ** 2 + (a[2] - q[2]) ** 2 ? c : a); bar(m, q, .055, 4); for (let j = 0; j < 3; j++) { const e = R() * 6.3, k = .35 + .5 * R(), s = m.map((v, n) => v + (q[n] - v) * k); bar(s, [s[0] + sin(e) * 1.1, s[1] + .3 + .7 * R(), s[2] + cos(e) * 1.1], .03, 3); }
      if (i % 2 === 0) { b.set('#75654e', K.thatch, .8); b.push(q[0], q[1], q[2], R() * 6); b.lathe([[0, -.2], [.34, -.12], [.5, .1], [.3, .12], [0, .04]], 8); b.pop(); } // a nest of sticks
      else for (let j = 0; j < 3; j++) { b.set(['#5f7a3e', '#6f8a48', '#56703a'][R() * 3 | 0], K.leaf, .9); b.push(q[0] + (R() - .5) * 1.5, q[1] - .3 - .5 * R(), q[2] + (R() - .5) * 1.5, R() * 6); const w = .35 + .4 * R(); b.lathe([[0, -.28 * w], [.8 * w, -.12 * w], [w, .1 * w], [.5 * w, .34 * w], [0, .42 * w]], 6); b.pop(); } }); // leaves in small tufts
    yield; } },
  points: () => [[0, 7, 0], [-50, 6, -20], [50, 6, 0], [-20, 7, 30], [20, 7, -30], [0, 1, 0]] });

const disc = ([x0, z0], list, r) => list.map(([x, z]) => [x - x0, z - z0, r]);
export const KEEP = { airfield: AIRFIELD.keep, lion_house: [[0, 0, 26], [8, 10, 20]], hippo_house: [[0, 0, 16], [0, -22, 16]], stork_trees: disc([0, 0], COLONY, 5) };
