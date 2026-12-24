// The places of the flight from Massinga to Pomene. How a place is written: js/scenery/landmarks/parts.js
import { K } from '../../js/scenery/landmarks/kit.js';
import { AIRFIELD, STRIP, RUNWAY } from './airfield.js';
import { shell } from '../../js/scenery/landmarks/ruin.js';
import { road } from '../../js/scenery/landmarks/road.js';
import { quality } from '../../js/shared.js';
const { sin, cos, PI, max, hypot } = Math;
export const SITES = [AIRFIELD, STRIP];
export { RUNWAY };
const around = (list, up = 2) => S => list.map(([x, z]) => [x, max(up, S.H(x, z) + up), z]);

// ---------------------------------------------------------------- the main road of the country, the EN1, through Massinga
SITES.push(road({ name: 'en1', path: [[-11834, 20000], [-12111, 21602], [-12140, 21780], [-12142, 21871], [-12118, 21996], [-12053, 22125], [-11983, 22207], [-11478, 22760], [-11352, 22900], [-11268, 23074], [-11250, 23221], [-11388, 23787], [-11491, 24155]] }));

// ---------------------------------------------------------------- Morrungulo: the bend of the beach under the coconut palms
SITES.push({ name: 'morrungulo', id: 'morrungulo', xz: [330, 13050], r: 60, far: 5000, reach: 3200, size: 300, points: around([[0, 0], [40, 330], [-50, -330], [-190, -640], [40, 560], [20, 160]]) });
// ---------------------------------------------------------------- the bay of Pomene: green water, channels and banks of sand behind the spit
SITES.push({ name: 'pomene_bay', id: 'pomene_bay', xz: [6900, -23300], r: 60, far: 6000, reach: 3600, size: 900, points: around([[0, 0], [-250, -350], [300, 450], [-400, 150], [200, -250], [-350, -700]], 1) });
// ---------------------------------------------------------------- the mangroves at the head of the bay, and the creeks that run through them
SITES.push({ name: 'mangroves', id: 'mangroves', xz: [9900, -20850], r: 60, far: 6000, reach: 3400, size: 1000, points: around([[0, 0], [-500, 100], [500, -100], [200, 600], [-200, -500], [700, 300]], 4) });
// ---------------------------------------------------------------- the spit: three kilometres of white sand with the sea on one side and the bay on the other
SITES.push({ name: 'pomene_spit', id: 'pomene_spit', xz: [6100, -25900], r: 60, far: 6000, reach: 3400, size: 900, points: around([[0, 0], [-300, -500], [250, 600], [-500, -900], [500, 1200], [0, -300]]) });
// ---------------------------------------------------------------- the bare dunes behind the long beach
SITES.push({ name: 'white_dunes', id: 'white_dunes', xz: [3450, -6000], r: 60, far: 6000, reach: 4200, size: 900, points: around([[0, 0], [150, -500], [-150, 500], [-350, 200], [250, -150], [-250, 700]], 3) });

// ---------------------------------------------------------------- Hotel Pomene, on the point between the bay and the ocean, empty since the seventies.
// The outlines come from the footprints on the map, which do not say what is hotel and what was built later: that the big one and the row beside it belong to it is a guess, and so are the floors.
const HOTEL = [11830, -21540], BLOCKS = [[11815, -21502, 39, 20, -.43, 2, .4], [11809, -21485, 23, 6, -.40, 1, .5], [11820, -21544, 16, 9, .40, 1, .4], [11837, -21599, 16, 9, -.42, 1, .45], [11842, -21579, 14, 9, .96, 1, .4], [11847, -21559, 14, 8, -1.38, 1, .5], [11849, -21542, 13, 7, -.08, 1, .35], [11850, -21530, 13, 7, -.06, 1, .4], [11853, -21518, 13, 8, -.09, 1, .45], [11837, -21619, 14, 9, 1.76, 1, .4], [11833, -21645, 17, 12, .23, 1, .5]];
SITES.push({ name: 'hotel_pomene', id: 'hotel_pomene', xz: HOTEL, r: 220, far: 6500, reach: 3200, size: 130, *build(S) {
  const b = S.b, r = S.r;
  for (const [x, z, L, W, ry, floors, missing] of BLOCKS) { const X = x - HOTEL[0], Z = z - HOTEL[1], c = cos(ry), s = sin(ry), hs = [[L / 2, W / 2], [-L / 2, W / 2], [L / 2, -W / 2], [-L / 2, -W / 2]].map(([u, v]) => S.H(X + u * c + v * s, Z - u * s + v * c)), top = max(...hs), low = Math.min(...hs); b.push(X, top + .1, Z, ry); if (top - low > 1.2) { b.set('#b3a994', K.concrete, .6); b.box(0, low - top - 1, 0, L + .4, top - low + .6, W + .6); } shell(b, r, L, W, floors, { missing }); b.pop(); yield; }
  S.g.set('#c9b28a', K.dirt); S.g.patch(-6, 40, 34, 24, S.H, { inner: .5, cover: .6 }); S.g.patch(2, -30, 26, 40, S.H, { inner: .5, cover: .5 }); S.g.strip([[-4, 60], [-40, 110], [-60, 190]], 4, S.H, { edge: 1.6, cover: .7, step: 6 });
  const T = [], near = (x, z) => BLOCKS.some(([a, c, L, W]) => hypot(x + HOTEL[0] - a, z + HOTEL[1] - c) < max(L, W) * .56 + 1.5);
  for (let i = 0; i < [40, 70, 110][quality.level]; i++) { const x = -110 + 200 * r(), z = -120 + 300 * r(); if (S.H(x, z) < 2.5 || near(x, z)) continue; if (r() < .25) { const h = 7 + 6 * r(); T.push(['palm', x, z, { height: h, width: h * .62, tint: [.92 + .2 * r(), .95 + .15 * r(), .85 + .2 * r()] }]); } else { const w = 1.8 + 3 * r(); T.push([r() < .5 ? 'milkwood' : 'thicket', x, z, { width: w, height: w * .65 }]); } } S.plants(T); },
  points: S => [[-15, S.H(-15, 38) + 5, 38], [-30, S.H(-30, 30) + 4, 30], [2, S.H(2, 45) + 4, 45], [10, S.H(10, -4) + 2, -4], [17, S.H(17, -20) + 2, -20], [6, S.H(6, -80) + 2, -80]] });

// ---------------------------------------------------------------- the blowhole in the rocks below the hotel: when a big wave runs in underneath, the sea comes out of the top. Exactly where among these rocks it is, is a guess.
const HOLE = [11957, -21546];
SITES.push({ name: 'blowhole', id: 'blowhole', xz: HOLE, r: 90, far: 4200, reach: 1500, size: 16, *build(S) {
  const r = S.r, g = max(1.2, S.H(0, 0)), T = [], stone = (x, z, w, h, y) => T.push([w > 6 ? 'reef' : ['boulder', 'block', 'ledge'][r() * 3 | 0], x, z, { y, width: w, height: h, turn: r() }]); S.top = g + 1.6; yield;
  for (let i = 0; i < 11; i++) { const a = i / 11 * 2 * PI + r() * .3, d = 3.2 + 1.6 * r(), w = 3.4 + 2.2 * r(); stone(cos(a) * d, sin(a) * d, w, 2 + 1.3 * r(), g - .8); } // a ring of stones round the hole
  for (let i = 0; i < 46; i++) { const x = -30 + 70 * r(), z = -60 + 150 * r(), y = S.H(x, z); if (y > 3 || y < -1.4 || hypot(x, z) < 9) continue; const w = 2 + 9 * r() ** 2; stone(x, z, w, .9 + 1.5 * r(), y - .4); } S.rocks(T); },
  update(dt, t, S) { S.next = (S.next ?? 2) - dt; if (S.next > 0 || !S.fx) return; const r = S.r, n = [40, 80, 120][quality.level]; S.next = 4.5 + 4 * r(); // each big wave: a column of drops some twelve metres high, and mist that hangs behind
    for (let i = 0; i < n; i++) { const a = r() * 2 * PI, v = 9 + 7 * r(), o = .5 + 1.5 * r(); S.fx.drop(S.x + sin(a) * .5, S.top, S.z + cos(a) * .5, sin(a) * o, v, cos(a) * o, 1.6 + 1.4 * r(), .3, 1.3 + .9 * r(), .75, 9.8, r() * .9); } S.fx.blow({ x: S.x, y: S.top, z: S.z }, 8); },
  points: S => [[0, 6, 0], [0, 10, 0], [0, 2, 0], [3, 2, 2], [-3, 2, -2]] });

// circles (metres from the place) where no generic building may be drawn, because the real one stands here
export const KEEP = { airfield: AIRFIELD.keep, strip: STRIP.keep, hotel_pomene: BLOCKS.map(([x, z, L, W]) => [x - HOTEL[0], z - HOTEL[1], max(L, W) * .6]) };
