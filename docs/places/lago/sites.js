// The places of the flight over Lake Niassa. How a place is written: js/scenery/landmarks/parts.js
import { K } from '../../js/scenery/landmarks/kit.js';
import { AIRFIELD, RUNWAY } from './airfield.js';
import { door, win } from '../../js/scenery/landmarks/homes.js';
import { baobabs } from '../../js/scenery/landmarks/baobab.js';
const { PI, sin, max, sqrt } = Math;
export const SITES = [AIRFIELD];
export { RUNWAY };
const view = (name, id, xz, size, pts, up = 2, reach = 4600) => SITES.push({ name, id, xz, r: 60, far: 8000, reach, size, points: S => pts.map(([x, z]) => [x, max(0, S.H(x, z)) + up, z]) });

// ---------------------------------------------------------------- places that are there already, in the land and the houses
view('metangula', 'metangula', [620, 31900], 700, [[0, 0], [-420, 300], [420, 260], [-200, -420], [240, -300], [-500, 700]], 4, 5200);
view('messumba', 'messumba', [-1500, 23100], 620, [[0, 0], [-300, -240], [320, -180], [-220, 280], [260, 260], [60, 20]], 4, 4600);
view('cove_nkwichi', 'cove', [-10420, -21900], 420, [[0, 0], [-60, -230], [40, 220], [160, -80], [180, 120], [-90, 60]], 1, 4200);
view('cove_south', 'cove', [-9050, -17000], 420, [[0, 0], [-60, -230], [-60, 220], [160, -80], [180, 120], [-120, 60]], 1, 4200);
view('spit', 'spit', [-12500, 3000], 900, [[-650, -450], [-300, -200], [300, 100], [-200, 500], [300, 1000], [700, -150]], 1, 5600);
view('cobue', 'cobue', [-4560, -29600], 620, [[0, 0], [-260, 260], [240, -300], [220, 180], [-120, -260], [60, 60]], 4, 5000);
view('reeds', 'reeds', [-5420, -28800], 460, [[0, 0], [-180, 160], [60, -240], [140, 60], [-60, 260], [60, 80]], 2, 4400);

// ---------------------------------------------------------------- the church of Cóbuè: far too large for the village, a ruin for twenty years after the war, and whole again. The building is the one that OpenStreetMap shows in this shape and size; that it is the church, and how its front looks, is a guess
SITES.push({ name: 'cobue_church', id: 'cobue_church', xz: [-4336, -29773.5], r: 60, far: 7000, reach: 3800, size: 54, *build(S) {
  const b = S.b, g = S.H(0, 0); S.g0 = g; b.push(0, g, 0, -2.464); // its front looks north-west, to the lake
  b.set('#f6f3ea', K.wall, .3); b.box(0, -2, -1, 12.7, 10, 52); b.set('#b9bcba', K.sheet, .35); b.push(0, 8, -1, PI / 2); b.gable(0, 0, 0, 52, 12.7, 3.6, { over: .6 }); b.pop(); yield;
  b.set('#f6f3ea', K.wall, .3); b.box(12, -2, 20.6, 11.4, 6.6, 12.2); b.set('#b9bcba', K.sheet, .35); b.push(12, 4.6, 20.6, 0); b.gable(0, 0, 0, 11.6, 12.4, 1.8, { over: .4 }); b.pop(); // the side house, where the map has one
  b.set('#fbf8f0', K.wall, .25); b.box(0, -2, 25.6, 14, 11.4, 1.4); b.box(0, 9.4, 25.6, 9, 2.4, 1.4); b.box(0, 11.8, 25.6, 4.4, 2, 1.4); b.set('#c9bfa8', K.concrete, .4); b.box(0, 9.1, 25.7, 14.5, .45, 1.8); b.set('#8a7a66', K.wood, .3); b.bar([0, 13.8, 25.6], [0, 16.6, 25.6], .11, 4); b.bar([-.9, 15.6, 25.6], [.9, 15.6, 25.6], .11, 4);
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { b.set('#ece7da', K.wall, .3); b.box(s * 6.6, -2, -23 + i * 5.4, .9, 8.6, .7); if (s < 0 || i < 7) win(b, s * 6.42, 4.2, -20.3 + i * 5.4, 1.1, 2.8, s > 0 ? 1 : 3, { frame: '#5c6f74' }); } // buttresses and tall windows
  door(b, 0, 0, 26.35, 2.8, 4.6, 0, '#5a4330'); for (const s of [-1, 1]) win(b, s * 4.2, 5.2, 26.35, 1.1, 2.6, 0, { frame: '#5c6f74' }); win(b, 0, 7.6, 26.35, 1.9, 1.9, 0, { frame: '#5c6f74' }); b.pop(); S.g.set('#c39a6c', K.dirt); S.g.patch(-22, -26, 26, 18, S.H, { inner: .6, cover: .7 }); },
  points: S => [[-17, S.g0 + 14, -21], [-12, S.g0 + 5, -26], [-22, S.g0 + 5, -15], [14, S.g0 + 7, 25], [22, S.g0 + 6, 17], [0, S.g0 + 11, 0]] });

// ---------------------------------------------------------------- the ferry between Metangula and the other shore: thirty-two metres long, seven wide (en.wikipedia.org/wiki/MV_Chambo). That she lies here this evening, and her looks, are invented
SITES.push({ name: 'ferry', id: 'ferry', xz: [676, 32700], r: 40, far: 6500, reach: 3600, size: 32, *build(S) {
  const b = S.b, L = 32, B = 7, w = t => B / 2 * (t < .1 ? .82 + 1.8 * t : t > .72 ? sqrt(max(0, 1 - ((t - .72) / .28) ** 2)) : 1); b.push(0, 0, 0, 1.75);
  for (const [y0, y1, c] of [[-.8, .35, '#7c3428'], [.35, 2.3, '#27506f'], [2.3, 2.9, '#eef0ec']]) for (const k of [-1, 1]) { b.set(c, K.paint, .35); b.grid((i, j) => { const t = i / 24, y = j ? y1 : y0, r = t > .8 ? (t - .8) * 5 : 0; return [(t - .5) * L + r * y * .35, y + (y > .4 ? r * r * .9 : 0), k * w(t) * (y < .3 ? .93 : 1)]; }, 24, 1, { flip: k < 0 }); }
  b.set('#27506f', K.paint, .35); b.quad([-L / 2, -.8, -B * .38], [-L / 2, -.8, B * .38], [-L / 2, 2.9, B * .41], [-L / 2, 2.9, -B * .41]); b.set('#8f8a7c', K.paint, .4); b.grid((i, j) => { const t = i / 24; return [(t - .5) * L, 2.3, (j ? -1 : 1) * w(t) * .98]; }, 24, 1); yield;
  b.set('#f3f2ec', K.paint, .25); b.box(-4, 2.3, 0, 16, 2.5, 5.6); b.box(-1, 4.9, 0, 7, 2.2, 4.4); b.set('#d9dad4', K.paint, .3); b.box(-4.4, 4.8, 0, 18, .14, 6.7); b.box(-1, 7.1, 0, 7.8, .14, 5); b.set('#24343c', K.glass, 0); for (const s of [-1, 1]) for (let i = 0; i < 7; i++) b.box(-11 + i * 2.2, 3.2, s * 2.82, 1.3, .9, .06); b.box(2.55, 5.6, 0, .06, .95, 3.8); for (const s of [-1, 1]) b.box(-.6, 5.6, s * 2.22, 5, .9, .06);
  b.set('#c98a2f', K.paint, .3); b.box(-8, 4.9, 0, 1.6, 3, 1.5); b.set('#e9e9e4', K.paint, .2); b.bar([.6, 7.2, 0], [.6, 11.4, 0], .07, 4); b.bar([10.6, 3, 0], [9.6, 8, 0], .09, 4); for (const s of [-1, 1]) { b.bar([-14.6, 3.9, s * 2.9], [-12.4, 3.9, s * 3.2], .03, 4); b.bar([5, 3.9, s * 3.3], [12.4, 4.1, s * 2.2], .03, 4); } b.set('#ffd9a0', K.lamp, .5); b.box(.6, 11.3, 0, .2, .25, .2); b.pop(); },
  points: () => [[0, 11, 0], [-15.5, 2, 2.6], [15.5, 3, -2.6], [-6, 7, 1], [4, 6, 0], [0, .5, 0]] });

// ---------------------------------------------------------------- the great baobab of Nkwichi, said to be more than two thousand years old, and two more on this shore. That they stand here is known for the first; the exact places are a guess
SITES.push(baobabs('baobab_nkwichi', [-10214, -21780], [[-10214, -21780, 23, 4.6], [-10180, -21700, 14, 2.2]], 'baobab_nkwichi'), baobabs('baobab_cobue', [-4420, -29500], [[-4420, -29500, 17, 2.8]], 'baobab_cobue'), baobabs('baobab_shore', [-3700, 24330], [[-3700, 24330, 16, 2.7], [-3650, 24250, 13, 2]], 'baobab_shore'));
const disc = (c, l) => l.map(([x, z]) => [x - c[0], z - c[1], 12]);
export const KEEP = { airfield: AIRFIELD.keep, cobue_church: [[0, 0, 13], [-10, -13, 13], [10, 13, 13], [-18, -7, 12], [-14, -20, 10], [17, 21, 9]], ferry: [], baobab_nkwichi: disc([-10214, -21780], [[-10214, -21780], [-10180, -21700]]), baobab_cobue: [[0, 0, 12]], baobab_shore: disc([-3700, 24330], [[-3700, 24330], [-3650, 24250]]) };
