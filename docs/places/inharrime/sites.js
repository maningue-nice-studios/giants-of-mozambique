// The places of the flight over the lagoons of Inharrime. How a place is written: js/scenery/landmarks/parts.js
import { K } from '../../js/scenery/landmarks/kit.js';
import { win, door } from '../../js/scenery/landmarks/homes.js';
import { gallery } from '../../js/scenery/landmarks/parts.js';
import { AIRFIELD, RUNWAY } from './airfield.js';
import { road } from '../../js/scenery/landmarks/road.js';
import { quality } from '../../js/shared.js';
const { sin, cos, PI, max, sqrt } = Math;
export const SITES = [AIRFIELD];
export { RUNWAY };
const around = (list, up = 2) => S => list.map(([x, z]) => [x, max(up, S.H(x, z) + up), z]);
const view = (name, id, xz, size, list, up, far = 6000, reach = 3800) => SITES.push({ name, id, xz, r: 60, far, reach, size, points: around(list, up) });

// ---------------------------------------------------------------- the main road of the country, the EN1: through Quissico, and past the lagoon of Poelela into Inharrime
SITES.push(road({ name: 'en1_quissico', path: [[-24422, 15769], [-24267, 15801], [-24194, 15825], [-24130, 15861], [-22930, 16678], [-22896, 16697], [-22799, 16725], [-22744, 16729], [-22648, 16716], [-22195, 16583], [-22142, 16548], [-22099, 16491]] }));
SITES.push(road({ name: 'en1_inharrime', path: [[3784, -6261], [3912, -6317], [4009, -6375], [4130, -6469], [4185, -6522], [4999, -7382], [5045, -7449], [5071, -7529], [5076, -7609], [5061, -7951], [5066, -7983], [5084, -8039], [5115, -8097], [5167, -8152], [5559, -8494], [5658, -8589], [6154, -9099], [6233, -9190], [6676, -9853], [7147, -10584]] }));

// ---------------------------------------------------------------- water, in every colour
view('quissico_lagoon', 'quissico_lagoon', [-20600, 18900], 1100, [[0, 0], [-700, 300], [700, -300], [-300, 700], [500, 400], [0, -400]], 1);
view('quissico_end', 'quissico_lagoon', [-30600, 23300], 1100, [[0, 0], [700, -300], [-500, 500], [400, 500], [900, 200], [-300, -100]], 1);
view('long_lagoon', 'long_lagoon', [500, 10900], 1200, [[0, 0], [-900, 500], [900, -500], [-300, 500], [500, 200], [300, -500]], 1);
view('poelela', 'poelela', [2400, -1500], 1300, [[0, 0], [-700, -500], [900, 300], [-500, 500], [600, -600], [1300, 700]], 1);
view('poelela_east', 'poelela', [9000, -6900], 1300, [[0, 0], [-900, 100], [900, -100], [-400, 700], [500, 600], [1200, 300]], 1);
view('two_waters', 'two_waters', [4650, -7600], 420, [[0, 0], [-250, 120], [180, -90], [330, -40], [-120, 160], [260, 150]], 1, 5000, 3200);
view('jade_lake', 'jade_lake', [18250, 1000], 700, [[0, 0], [-300, -300], [300, -300], [250, 250], [-250, 300], [0, 550]], 1, 5000, 3200);
for (const [n, x, z] of [['dunes_a', 6300, 10400], ['dunes_b', 12000, 6900], ['dunes_c', -4900, 15300], ['dunes_d', -13500, 18700]]) view('high_' + n, 'high_dunes', [x, z], 900, [[0, 0], [250, -150], [-250, 150], [450, -250], [-450, 250], [-100, -150]], 4);

// ---------------------------------------------------------------- the lighthouse of Závora: 1910, a round white tower of sixteen metres with a gallery, beside a keeper's house of one floor. It has had no lantern since 1995, and still flashes every ten seconds (ibiblio.org/lighthouse). How the house is cut, its roof and its colours are a guess, and so is which side of it the tower stands on.
SITES.push({ name: 'zavora_light', id: 'zavora_light', xz: [23605, -4068], r: 120, far: 9000, reach: 3400, size: 20, *build(S) {
  const b = S.b, g = S.H(0, 0), W = '#f1ede3';
  b.push(0, g, 0, -.55); b.set('#b9b1a0', K.concrete, .5); b.box(0, -1.4, 0, 6, 1.9, 6); b.set(W, K.wall, .4); b.lathe([[2.3, .4], [2.05, 6], [1.75, 14]], 28); b.set('#dcd6c8', K.paint, .6); b.lathe([[1.75, 13.7], [2.6, 14.4], [2.6, 14.8]], 28); b.disc(0, 14.8, 0, 2.6, 28); gallery(b, 14.8, 2.45, 16, 1.0, '#8d867a');
  b.set(W, K.paint, .5); b.lathe([[1.1, 14.8], [1.1, 15.7]], 20); b.disc(0, 15.7, 0, 1.1, 20); b.set('#6d7478', K.paint, .4); b.lathe([[.22, 15.7], [.22, 16.2]], 10); b.set('#fff6d8', K.lamp, .8); b.lathe([[.2, 16.2], [.2, 16.6], [0, 16.7]], 10); // the lamp stands in the open
  door(b, 0, .4, 2.25, 1, 2.1, 0, '#6a4a3a'); for (const y of [5.5, 9.5]) win(b, 0, y, 2.02, .5, .9, 0, { frame: '#8a7f6c' }); yield;
  b.set('#b9b1a0', K.concrete, .5); b.box(-10.5, -1.4, 0, 12.6, 1.9, 8.6); b.set(W, K.wall, .5); b.box(-10.5, .5, 0, 11.6, 3.2, 7.6); b.set('#a4553f', K.tile, .5); b.hip(-10.5, 3.7, 0, 11.6, 7.6, 1.7, { over: .6 });
  for (const s of [-1, 1]) { for (const x of [-14.6, -12.4, -8.6, -6.4]) win(b, x, 2.1, s * 3.82, .9, 1.25, s > 0 ? 0 : 2, { frame: '#7f8a86' }); door(b, -10.5, .5, s * 3.82, 1.1, 2.2, s > 0 ? 0 : 2, '#6a4a3a'); } b.pop(); yield;
  S.g.set('#cdb48b', K.dirt); S.g.patch(-5, -2, 19, 15, S.H, { inner: .5, cover: .7 }); S.g.strip([[-16, 2], [-40, 14], [-90, 20]], 2.6, S.H, { edge: 1.4, cover: .7, step: 5 });
  const T = []; for (let i = 0; i < [20, 34, 54][quality.level]; i++) { const a = S.r() * 2 * PI, e = 24 + 70 * sqrt(S.r()), x = cos(a) * e, z = sin(a) * e, w = 2 + 3 * S.r(); if (S.H(x, z) < 3) continue; T.push([S.r() < .4 ? 'milkwood' : 'thicket', x, z, { width: w, height: w * (.5 + .3 * S.r()) }]); } S.plants(T); S.lamp = [0, g + 16, 0]; },
  points: S => [S.lamp, [0, S.lamp[1] - 5, 0], [0, S.lamp[1] - 14, 2], [-8, S.lamp[1] - 12, -5], [-14, S.lamp[1] - 13, -8]] });

// circles (metres from the place) where no generic building may be drawn, because the real one stands here
export const KEEP = { airfield: AIRFIELD.keep, zavora_light: [[0, 0, 9], [-9, -5, 11]] };
