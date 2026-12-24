// The places of the flight from Ponta do Ouro to Santa Maria. How a place is written: js/scenery/landmarks/parts.js
import { K } from '../../js/scenery/landmarks/kit.js';
import { win, door } from '../../js/scenery/landmarks/homes.js';
import { gallery, lantern } from '../../js/scenery/landmarks/parts.js';
import { AIRFIELD, RUNWAY } from './airfield.js';
import { quality } from '../../js/shared.js';
const { sin, cos, PI, max, sqrt } = Math;
export const SITES = [AIRFIELD];
export { RUNWAY };
const around = (list, up = 2) => S => list.map(([x, z]) => [x, max(up, S.H(x, z) + up), z]);
const view = (name, id, xz, size, list, up, far = 6000, reach = 3800) => SITES.push({ name, id, xz, r: 60, far, reach, size, points: around(list, up) });

// ---------------------------------------------------------------- lakes, mangroves, points
view('satine', 'satine', [-3300, 29300], 1000, [[0, 0], [-850, -200], [800, 100], [0, 900], [0, -900], [-500, 500]], 1);
view('piti_south', 'piti', [-1200, 9400], 1300, [[0, 0], [-1100, 500], [900, -900], [900, 700], [-300, -900], [300, 900]], 1);
view('piti_north', 'piti', [500, 5600], 1300, [[0, 0], [-700, -200], [900, 300], [500, 1100], [100, -1100], [-300, 900]], 1);
view('maundo', 'maundo', [350, -6900], 1000, [[0, 0], [-525, -210], [630, 210], [0, 770], [-140, -910], [350, -490]], 1);
view('bembe', 'bembe', [450, -21300], 800, [[0, 0], [-350, -500], [300, 500], [250, -300], [-200, 300], [100, 700]], 2);
view('mangroves_south', 'machangulo_mangroves', [-700, -33300], 450, [[0, 0], [-75, 300], [100, -300], [150, 50], [-150, -100], [50, 150]], 3);
view('mangroves_north', 'machangulo_mangroves', [1900, -40600], 450, [[0, 0], [-175, 250], [225, -250], [125, 100], [-125, -125], [50, 200]], 3);
view('santa_maria', 'santa_maria', [7350, -44600], 600, [[0, 0], [-180, 360], [300, -390], [360, 180], [-90, -300], [120, 60]], 3);
view('milibangalala', 'milibangalala', [4850, -4350], 260, [[0, 0], [-100, -130], [-40, 170], [40, 40], [-140, 0], [-30, -60]], 3);
view('ponta_do_ouro', 'ponta_do_ouro', [1420, 39020], 450, [[0, 0], [200, 225], [-150, -450], [-225, 100], [75, 250], [-125, -200]], 4);

// ---------------------------------------------------------------- the lighthouse of Ponta do Ouro: 1942, an open frame of white concrete, eight metres high, with two galleries, on the keeper's house, on a wooded hill close to the border; its light stands 114 m above the sea and flashes twice every ten seconds (ibiblio.org/lighthouse). It stands in the clearing that the satellite shows. The cut of the house is a guess
SITES.push({ name: 'ponta_light', id: 'ponta_light', xz: [880, 40590], r: 110, far: 9000, reach: 3400, size: 14, *build(S) {
  const b = S.b, g = S.H(0, 0), W = '#f1ede3', C = '#e6e1d5';
  b.push(0, g, 0, .3); b.set('#b9b1a0', K.concrete, .5); b.box(0, -1.8, 0, 9.4, 2.1, 8.4); b.set(W, K.wall, .4); b.box(0, .3, 0, 8.6, 3.2, 7.6); b.set(C, K.concrete, .3); b.box(0, 3.5, 0, 9.4, .28, 8.4);
  for (const x of [-2.6, 2.6]) for (const s of [-1, 1]) win(b, x, 2, s * 3.83, 1, 1.15, s > 0 ? 0 : PI, { frame: '#7f8a86' }); door(b, 0, .3, 3.83, 1, 2.1, 0, '#4a6a78'); yield;
  b.set(W, K.concrete, .3); const y0 = 3.78, y1 = 11.2; for (const x of [-1, 1]) for (const z of [-1, 1]) b.bar([x * 1.9, y0, z * 1.9], [x * 1.35, y1, z * 1.35], .2, 4);
  for (const [y, r] of [[5.6, 1.77], [7.5, 1.63]]) for (const s of [-1, 1]) { b.bar([-r, y, s * r], [r, y, s * r], .13, 4); b.bar([s * r, y, -r], [s * r, y, r], .13, 4); }
  b.box(0, 8.6, 0, 4.4, .2, 4.4); b.box(0, 11.1, 0, 3.9, .24, 3.9); gallery(b, 8.8, 2.1, 12, .95, '#d8d4c8'); gallery(b, 11.34, 1.85, 12, .95, '#d8d4c8'); b.bar([1.2, 3.8, 1.2], [1.2, 11.2, 1.2], .05, 4); b.bar([.8, 3.8, 1.2], [.8, 11.2, 1.2], .05, 4); for (let y = 4; y < 11; y += .4) b.bar([.8, y, 1.2], [1.2, y, 1.2], .03, 3); lantern(b, 11.34, .8, 1.3, W, 8, 10); b.pop(); yield;
  S.g.set('#c9b48c', K.dirt); S.g.patch(0, 0, 21, 19, S.H, { inner: .5, cover: .75 }); S.g.strip([[-4, -14], [-30, -60], [-40, -130], [-20, -220]], 2.8, S.H, { edge: 1.4, cover: .7, step: 6 });
  const T = []; for (let i = 0; i < [30, 60, 110][quality.level]; i++) { const a = S.r() * 2 * PI, e = 24 + 80 * sqrt(S.r()), x = cos(a) * e, z = sin(a) * e, w = 4 + 4 * S.r(); T.push([S.r() < .7 ? 'milkwood' : 'thicket', x, z, { width: w, height: w * (.6 + .3 * S.r()) }]); } S.plants(T); S.lamp = [0, g + 12, 0]; },
  points: S => [S.lamp, [0, S.lamp[1] - 5, 0], [0, S.lamp[1] - 11, 3], [4, S.lamp[1] - 9, 3], [-4, S.lamp[1] - 9, 3]] });

// circles (metres from the place) where no generic building may be drawn, because the real one stands here
export const KEEP = { airfield: AIRFIELD.keep, ponta_light: [[0, 0, 26]] };
