// The places of the Vilankulo flight. How a place is written: js/scenery/landmarks/parts.js
import { K } from '../../js/scenery/landmarks/kit.js';
import { AIRFIELD, RUNWAY } from './airfield.js';
import { win, door, mixHex } from '../../js/scenery/landmarks/homes.js';
import { gallery, lantern } from '../../js/scenery/landmarks/parts.js';
import { quality } from '../../js/shared.js';
const S_ = Math.sin, C_ = Math.cos, PI = Math.PI;
export const SITES = [AIRFIELD];
export { RUNWAY };
const around = (list, up = 2) => S => list.map(([x, z]) => [x, Math.max(up, S.H(x, z) + up), z]);

// ---------------------------------------------------------------- Vilankulo: the town beach below the red bluff
SITES.push({ name: 'vilankulo_beach', id: 'vilankulo_beach', xz: [-10080, 23700], r: 60, far: 5000, reach: 3600, size: 300, points: around([[0, 0], [20, 420], [40, 900], [-10, -420], [-30, -880], [-140, 100]]) });
// ---------------------------------------------------------------- the sandbanks that come out of the bay at low water
SITES.push({ name: 'sandbanks', id: 'sandbanks', xz: [-3212, 27262], r: 60, far: 5000, reach: 3400, size: 700, points: around([[0, 0], [-420, -160], [300, 160], [-160, 300], [460, -120], [120, -300]], 1) });
SITES.push({ name: 'sandbanks_east', id: 'sandbanks', xz: [-1084, 25073], r: 60, far: 5000, reach: 3400, size: 600, points: around([[0, 0], [-260, -120], [260, 140], [-60, 260], [340, -60]], 1) });
// ---------------------------------------------------------------- Magaruque, the small island with a wall of sand on one side and a reef on the other
SITES.push({ name: 'magaruque', id: 'magaruque', xz: [658, 21516], r: 60, far: 5000, reach: 3800, size: 900, points: around([[0, 0], [-150, -700], [-260, 420], [260, 300], [120, 900], [160, -400]], 4) });
// ---------------------------------------------------------------- the great dunes on the ocean side of Bazaruto
SITES.push({ name: 'bazaruto_dunes', id: 'bazaruto_dunes', xz: [7340, -19000], r: 60, far: 6000, reach: 3800, size: 700, points: around([[0, -60], [10, -1270], [-110, -630], [30, -450], [-240, 550], [300, 100]], 3) });
// ---------------------------------------------------------------- Two Mile Reef, off the gap between Bazaruto and Benguerra
SITES.push({ name: 'two_mile_reef', id: 'two_mile_reef', xz: [8671, 3780], r: 60, far: 5000, reach: 2600, size: 600, points: () => [[0, 0], [60, -420], [-60, 420], [30, -200], [-20, 220]].map(([x, z]) => [x, .3, z]) });

// ---------------------------------------------------------------- the lighthouse of Bazaruto: 1913, a round white tower of twenty-six metres with a red dome, out of use, in the court of its white keepers' house
SITES.push({ name: 'bazaruto_light', id: 'bazaruto_light', xz: [7497, -26844], r: 130, far: 9000, reach: 3800, size: 32, *build(S) {
  const b = S.b, g = S.H(0, 0), W = '#f1ede3', R = '#9c3a2c';
  b.push(0, g, 0, -.02); b.set('#b9b1a0', K.concrete, .5); b.lathe([[3.9, -1.6], [3.8, .5], [3.8, .5], [0, .55]], 28); // the tower stands in the middle of the court
  b.set(W, K.paint, .4); b.lathe([[2.95, .5], [2.75, 5], [2.5, 11], [2.28, 17], [2.12, 21.4]], 36); b.set('#cfc8b8', K.paint, .8); b.lathe([[2.12, 21.4], [2.35, 21.7], [3.1, 22.05], [3.1, 22.05], [3.1, 22.35], [3.1, 22.35], [0, 22.4]], 36); b.set(W, K.paint, .6); b.lathe([[1.75, 22.35], [1.75, 23.1], [1.75, 23.1], [1.82, 23.15]], 24); gallery(b, 22.35, 2.95, 18, 1.0, '#8d867a'); lantern(b, 23.1, 1.6, 1.7, R, 0, 10);
  for (const [y, z] of [[7, 2.68], [12, 2.48], [17, 2.30]]) { win(b, 0, y, z, .55, .95, 0, { frame: '#8a7f6c' }); win(b, z, y - 2, 0, .55, .95, 1, { frame: '#8a7f6c' }); win(b, 0, y - 1, -z, .55, .95, 2, { frame: '#8a7f6c' }); } door(b, 0, .5, 2.95, 1.0, 2.1, 0, '#6a4a3a'); b.pop(); yield;
  // the house: four white wings round the court, flat roofs behind a low wall, arches of a veranda to the south
  const low = Math.min(...[[-13, -12], [13, -12], [13, 12], [-13, 12]].map(p => S.H(...p))) - g; b.push(0, g, 0); const wing = (x, z, w, d) => { b.set(W, K.wall, .3); b.box(x, low - .8, z, w, 4.6 - low, d); b.set('#b9a58d', K.concrete, .6); b.box(x, 3.62, z, w - .7, .1, d - .7); }; wing(0, -8.6, 25, 5.8); wing(0, 8.4, 25, 5.4); wing(-9.7, -.1, 5.6, 11.4); wing(9.6, -.1, 5.4, 11.4);
  b.set('#c9c1b0', K.paint, .6); for (const [x, z, w, d] of [[0, -11.5, 25.3, .3], [0, 11.1, 25.3, .3], [-12.5, -.2, .3, 22.6], [12.3, -.2, .3, 22.6]]) b.box(x, 3.7, z, w, .55, d); const O = { frame: '#7f8a86', shut: '#6d7f78' };
  for (let i = 0; i < 6; i++) { const u = -10 + i * 4; win(b, u, 1.7, 11.12, 1.0, 1.5, 0, O); if (i !== 2) win(b, u, 1.7, -11.52, 1.0, 1.5, 2, O); if (i < 5) { win(b, 12.32, 1.7, u + 2, 1.0, 1.5, 1, O); win(b, -12.52, 1.7, u + 2, 1.0, 1.5, 3, O); } } door(b, -2, 0, -11.52, 1.3, 2.3, 2, '#5d4a37'); b.pop(); S.lamp = [0, g + 24.2, 0]; yield;
  { const x = -31, z = 40, y = S.H(x, z); b.push(x, y, z, .4); b.set('#d8d2c4', K.wall, .8); b.box(0, -1, 0, 9, 3.9, 6); b.set('#a4705a', K.tile, .6); b.hip(0, 2.9, 0, 9, 6, 1.6, { over: .35 }); win(b, -2, 1.4, 3.02, .9, 1.1, 0, O); door(b, 1, 0, 3.02, .95, 2.05, 0); b.pop(); }
  S.g.set('#cdb48b', K.dirt); S.g.patch(0, 2, 24, 23, S.H, { inner: .55, cover: .8 }); S.g.strip([[-2, -14], [-6, -34], [-22, -60], [-40, -96]], 2.6, S.H, { edge: 1.4, cover: .75, step: 5 });
  { const T = []; for (let i = 0; i < [26, 44, 70][quality.level]; i++) { const a = S.r() * 2 * PI, R0 = 24 + 80 * Math.sqrt(S.r()), x = C_(a) * R0, z = S_(a) * R0; if (Math.hypot(x + 31, z - 40) < 9) continue; const w = 1.4 + 2.6 * S.r(); T.push([S.r() < .4 ? 'milkwood' : 'thicket', x, z, { width: w, height: w * (.4 + .3 * S.r()), tint: [.85 + .3 * S.r(), .95 + .2 * S.r(), .8 + .2 * S.r()] }]); } S.plants(T); } },
  points: S => [S.lamp, [0, S.lamp[1] - 6, 0], [0, S.lamp[1] - 13, 0], [0, S.lamp[1] - 21, 0], [-12, S.H(-12, 11) + 3, 11], [12, S.H(12, -11) + 3, -11]] });

// ---------------------------------------------------------------- Santa Carolina: the hotel of the nineteen-fifties, empty for half a century. Three floors of concrete with the sea wind blowing through
// a shell of slabs, posts and thin walls: L along x, W deep, its rooms open to both sides. missing: how much of the walls has gone
function shell(b, r, L, W, floors, { bay = 4.2, h = 3.1, missing = .35, roof = false } = {}) {
  const n = Math.round(L / bay), w = L / n, wall = ['#e3d8c2', '#ddcfb4', '#e8dfcb', '#d5c6aa'], paint = ['#a3c0ba', '#dcae97', '#e4d290', '#b3c6d2'];
  for (let f = 0; f <= floors; f++) { b.set(f === floors ? '#b3a994' : '#c6bca7', K.concrete, .5); b.box(0, f * h - (f ? .22 : 1.6), 0, L + (f ? 1.6 : .4), f ? .22 : 1.62, W + (f && f < floors ? 2.6 : f ? 1.2 : 1)); }
  for (let f = 0; f < floors; f++) { const y = f * h; b.set('#c4baa5', K.concrete, .5); for (let i = 0; i <= n; i++) for (const s of [-1, 0, 1]) b.box(-L / 2 + i * w, y, s * (W / 2 - .2), .34, h - .2, .34);
    for (let i = 0; i <= n; i++) if (i === 0 || i === n || r() > .18) { b.set(paint[r() * 4 | 0], K.wall, .5); b.box(-L / 2 + i * w, y, 0, .16, h - .22, W - .6); } // the walls between the rooms still have their colours
    for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const x = -L / 2 + (i + .5) * w, z = s * (W / 2 - .15), k = r(); b.set(mixHex(wall[r() * 4 | 0], '#6f6656', .05 + .25 * r()), K.wall, .5); if (k < missing) { if (r() < .6) b.box(x, y, z, w - .3, .5 + .5 * r(), .16); } else { b.box(x, y, z, w - .3, .95, .16); b.box(x, y + 2.45, z, w - .3, h - 2.67, .16); const q = .25 + .3 * r(); b.box(x - (w - .3) / 2 * (1 - q), y + .95, z, (w - .3) * q, 1.5, .16); }
      if (f && r() < .6) { b.set('#8d8474', K.rust, .7); b.box(x, y + .95, s * (W / 2 + 1.15), w - .2, .06, .05); b.box(x, y + .5, s * (W / 2 + 1.15), w - .2, .04, .04); } } }
  if (roof) { b.set('#8a5f4a', K.rust, .8); b.gable(0, floors * h, 0, L + .6, W + .6, 2.1, { over: .4, thick: .1 }); }
}
const HOTEL = [-7690, -17650];
SITES.push({ name: 'santa_carolina', id: 'santa_carolina', xz: HOTEL, r: 260, far: 6500, reach: 3400, size: 260, *build(S) {
  const b = S.b, r = S.r, put = (x, z, ry, f) => { const [X, Z] = [x - HOTEL[0], z - HOTEL[1]], y = S.H(X, Z); b.push(X, y + .1, Z, ry); f(); b.pop(); };
  put(-7701, -17654, -1.228, () => shell(b, r, 90, 13, 3)); yield; put(-7666, -17561, -1.24, () => shell(b, r, 52, 10, 2, { missing: .45 })); yield; put(-7526, -17648, -1.40, () => shell(b, r, 46, 8, 1, { missing: .5 })); yield; put(-7611, -17557, .44, () => shell(b, r, 31, 16, 2, { missing: .4 })); yield; put(-7548, -17381, -1.72, () => shell(b, r, 35, 10, 1, { missing: .3, roof: true })); yield;
  S.g.set('#c9b28a', K.dirt); S.g.strip([[-60, 60], [20, 40], [90, 60], [150, 30]], 5, S.H, { edge: 1.6, cover: .7, step: 6 }); S.g.patch(30, 40, 26, 20, S.H, { inner: .5, cover: .6 });
  const T = [], near = (x, z) => [[-11, -4, 50, .336, .942], [24, 89, 32, .32, .947], [164, 2, 28, .17, .985], [79, 93, 20, .9, -.42], [142, 269, 24, -.15, .99]].some(([a, c, l, u, v]) => { const dx = x - a, dz = z - c, p = dx * u + dz * v, q = -dx * v + dz * u; return Math.abs(p) < l && Math.abs(q) < 13; });
  for (let i = 0; i < [50, 80, 120][quality.level]; i++) { const x = -90 + 330 * r(), z = -160 + 460 * r(); if (S.H(x, z) < 1.4 || near(x, z)) continue; if (r() < .62) { const h = 8 + 7 * r(); T.push(['palm', x, z, { height: h, width: h * .62, tint: [.92 + .2 * r(), .95 + .15 * r(), .85 + .2 * r()] }]); } else { const w = 2 + 3 * r(); T.push([r() < .5 ? 'milkwood' : 'thicket', x, z, { width: w, height: w * .7 }]); } } S.plants(T); },
  points: S => [[-26, S.H(-26, -46) + 8, -46], [4, S.H(4, 38) + 8, 38], [-11, S.H(-11, -4) + 10, -4], [24, S.H(24, 89) + 5, 89], [164, S.H(164, 2) + 3, 2]] });

// circles (metres from the place) where no generic building may be drawn, because the real one stands here
export const KEEP = { airfield: AIRFIELD.keep, bazaruto_light: [[0, 0, 24], [-31, 40, 8]], santa_carolina: [[-11, -4, 26], [-26, -46, 14], [4, 38, 14], [24, 89, 22], [30, 112, 12], [164, 2, 14], [160, -20, 10], [168, 24, 10], [79, 93, 20], [142, 269, 20]] };
