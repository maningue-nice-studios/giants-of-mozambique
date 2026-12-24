// The places of the Bilene flight. How a place is written: js/scenery/landmarks/parts.js
import { K } from '../../js/scenery/landmarks/kit.js';
import { AIRFIELD, RUNWAY } from './airfield.js';
import { win, door } from '../../js/scenery/landmarks/homes.js';
import { gallery, lantern } from '../../js/scenery/landmarks/parts.js';
import { quality, lerp } from '../../js/shared.js';
const { sin, cos, PI, max } = Math;
export const SITES = [AIRFIELD];
export { RUNWAY };
const around = (list, up = 2) => S => list.map(([x, z]) => [x, max(up, S.H(x, z) + up), z]);

// ---------------------------------------------------------------- the lagoon: water between the town and the dunes, white sand all round
SITES.push({ name: 'lagoon', id: 'bilene_lagoon', xz: [1200, 100], r: 60, far: 6000, reach: 3800, size: 1200, points: around([[0, 0], [-300, 1200], [900, 200], [1500, -1300], [-900, 900], [600, -700]]) });
SITES.push({ name: 'far_lagoon', id: 'bilene_lagoon', xz: [5900, -2700], r: 60, far: 6000, reach: 3800, size: 1200, points: around([[0, 0], [-700, 400], [700, 300], [400, -700], [-900, -500], [100, 600]]) });
// ---------------------------------------------------------------- where the Limpopo ends: brown water, a bar of sand, white breakers
SITES.push({ name: 'limpopo_mouth', id: 'limpopo_mouth', xz: [24300, -8000], r: 60, far: 6000, reach: 3600, size: 1000, points: around([[0, 0], [900, -500], [-500, 700], [500, 500], [-300, -700], [1100, 100]], 3) });
// ---------------------------------------------------------------- the dunes without a plant on them, two of the big ones by the sea and those between the ocean and the western lakes
for (const [name, x, z] of [['dunes_east', 20000, -6900], ['white_dunes', 6200, -600], ['dunes_west', -11900, 8900], ['dunes_far', -14100, 10200], ['dunes_end', -16900, 11500]]) SITES.push({ name, id: 'white_dunes', xz: [x, z], r: 60, far: 6000, reach: 4200, size: 900, points: around([[0, 0], [-200, -450], [250, -300], [-250, 250], [250, 250], [0, 450]], 4) });
// ---------------------------------------------------------------- the point with the steep scarp west of the opening of the lagoon
SITES.push({ name: 'turtle_rocks', id: 'turtle_rocks', xz: [-2700, 5190], r: 60, far: 5000, reach: 2600, size: 260, points: around([[0, 0], [-130, -40], [120, -70], [-60, -110], [60, -120], [0, 40]], 3) });

// ---------------------------------------------------------------- the lighthouse of Monte Belo: 1914, a round white tower of fourteen metres with a red lantern, rising through the middle of the keeper's house, which has one floor (ibiblio.org/lighthouse). The size of the house, its roof and the shed are a guess
SITES.push({ name: 'monte_belo', id: 'monte_belo', xz: [23568, -10045], r: 130, far: 9000, reach: 3400, size: 20, *build(S) {
  const b = S.b, g = S.H(0, 0), W = '#f1ede3', R = '#a33526';
  b.push(0, g, 0, .5); b.set('#b9b1a0', K.concrete, .5); b.box(0, -1.4, 0, 17, 2.0, 13); b.set(W, K.wall, .5); b.box(0, .6, 0, 14, 3.4, 10); b.set('#a4553f', K.tile, .5); b.hip(0, 4.0, 0, 14, 10, 1.9, { over: .7 });
  for (const s of [-1, 1]) { for (const x of [-4.8, -2.4, 2.4, 4.8]) win(b, x, 2.3, s * 5.02, .95, 1.3, s > 0 ? 0 : 2, { frame: '#7f8a86' }); door(b, 0, .6, s * 5.02, 1.1, 2.2, s > 0 ? 0 : 2, '#6a4a3a'); for (const z of [-2.6, 2.6]) win(b, s * 7.02, 2.3, z, .95, 1.3, s > 0 ? 1 : 3, { frame: '#7f8a86' }); } yield;
  b.set(W, K.paint, .4); b.lathe([[2.2, .6], [2.05, 5], [1.85, 10.6]], 24); b.set('#dcd6c8', K.paint, .6); b.lathe([[1.85, 10.4], [2.5, 10.9], [2.5, 11.2]], 24); b.disc(0, 11.2, 0, 2.5, 24); b.set(W, K.paint, .5); b.lathe([[1.3, 11.2], [1.3, 12.1]], 20); gallery(b, 11.2, 2.35, 16, 1.0, '#8d867a'); lantern(b, 12.1, 1.2, 1.7, R, 10, 10); for (const y of [6.8, 9]) win(b, 0, y, 2.0, .5, .9, 0, { frame: '#8a7f6c' }); b.pop(); yield;
  { const y = S.H(-17, 8); b.push(-17, y, 8, .5); b.set(W, K.wall, .5); b.box(0, -1, 0, 5, 3.6, 4); b.set('#8f979a', K.sheet, .6); b.box(0, 2.6, 0, 5.7, .16, 4.7); door(b, 0, 0, 2.02, .9, 2, 0, '#5a6a6a'); b.pop(); } yield;
  S.g.set('#cdb48b', K.dirt); S.g.patch(0, 0, 21, 18, S.H, { inner: .5, cover: .75 }); S.g.strip([[-14, -8], [-34, -30], [-70, -58], [-120, -70]], 2.6, S.H, { edge: 1.4, cover: .7, step: 5 });
  const T = []; for (let i = 0; i < [26, 44, 70][quality.level]; i++) { const a = S.r() * 2 * PI, e = 24 + 85 * Math.sqrt(S.r()), x = cos(a) * e, z = sin(a) * e, w = 2 + 3 * S.r(); T.push([S.r() < .4 ? 'milkwood' : 'thicket', x, z, { width: w, height: w * (.5 + .3 * S.r()), tint: [.85 + .3 * S.r(), .95 + .2 * S.r(), .8 + .2 * S.r()] }]); } S.plants(T); S.lamp = [0, g + 13, 0]; },
  points: S => [S.lamp, [0, S.lamp[1] - 5, 0], [7, S.lamp[1] - 9, -3], [-7, S.lamp[1] - 9, 3], [0, S.lamp[1] - 12, 5]] });
export const KEEP = { airfield: AIRFIELD.keep, monte_belo: [[0, 0, 20], [-17, 8, 8]] };
