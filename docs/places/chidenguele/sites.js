// The places of the flight from Xai-Xai to Chidenguele. How a place is written: js/scenery/landmarks/parts.js
import { K } from '../../js/scenery/landmarks/kit.js';
import { win, door } from '../../js/scenery/landmarks/homes.js';
import { gallery, lantern } from '../../js/scenery/landmarks/parts.js';
import { AIRFIELD, RUNWAY } from './airfield.js';
import { road } from '../../js/scenery/landmarks/road.js';
import { quality } from '../../js/shared.js';
const { sin, cos, PI, max, min, hypot, atan2, sqrt } = Math, lerp = (a, b, t) => a + (b - a) * t;
export const SITES = [AIRFIELD];
export { RUNWAY };
const around = (list, up = 2) => S => list.map(([x, z]) => [x, max(up, S.H(x, z) + up), z]);
const view = (name, id, xz, size, list, up, far = 6000, reach = 3800) => SITES.push({ name, id, xz, r: 60, far, reach, size, points: around(list, up) });

// ---------------------------------------------------------------- the main road of the country, the EN1: at Chongoene, at Chidenguele, and through Xai-Xai
SITES.push(road({ name: 'en1_chongoene', path: [[-5177, 4964], [-4778, 4805], [-4589, 4736], [-3365, 4264], [-3269, 4246], [-2632, 4193], [-2571, 4183], [-2510, 4164], [-2466, 4143], [-2390, 4093], [-1920, 3759], [-1863, 3729], [-1784, 3700], [-1707, 3686], [-1642, 3684], [-259, 3764], [-176, 3768], [-113, 3763], [-29, 3745], [20, 3726], [78, 3695], [128, 3661], [209, 3580], [293, 3450], [453, 3196], [1513, 1526]] }));
SITES.push(road({ name: 'en1_chidenguele', path: [[35012, -8671], [35603, -8704], [38100, -8938], [38214, -8940], [38319, -8921], [38377, -8899], [38446, -8861], [38507, -8815], [38597, -8721], [39243, -8011], [39294, -7967], [39357, -7926], [39435, -7891], [39701, -7794], [39811, -7747], [39914, -7717], [39989, -7707], [40071, -7711], [40444, -7756]] }));
SITES.push(road({ name: 'en1_xaixai', speed: 9, gap: 70, path: [[-16164, 4379], [-15643, 5229], [-15470, 5508], [-15336, 5714], [-14890, 6435], [-14832, 6542], [-14783, 6608], [-14428, 7174], [-14377, 7241], [-14307, 7304], [-14255, 7338], [-14182, 7369], [-14075, 7392], [-13628, 7408], [-13107, 7414]] }));

// ---------------------------------------------------------------- lakes, dunes, reef and river
view('green_lake', 'green_lake', [5200, 7200], 1100, [[0, 0], [-500, 350], [450, -350], [500, 250], [-450, -250], [0, 500]], 1);
view('lakes_west', 'lake_string', [16800, 1300], 1200, [[0, 0], [-500, 0], [400, -300], [350, 450], [-200, 350], [-2300, 700]], 1);
view('lakes_mid', 'lake_string', [29300, -1500], 1200, [[0, 0], [-500, -300], [500, -300], [-200, 500], [1700, -900], [900, -700]], 1);
view('lakes_east', 'lake_string', [34800, -4300], 1200, [[0, 0], [0, -900], [-900, 700], [100, 900], [-300, 300], [250, -500]], 1);
view('nhambavale', 'nhambavale', [45500, -8250], 1300, [[0, 0], [-1100, 400], [900, -200], [-500, 100], [1700, -500], [400, 350]], 1);
for (const [n, x, z] of [['a', 20200, 4150], ['b', 21050, 3600], ['c', 11950, 7000]]) view('great_dunes_' + n, 'great_dunes', [x, z], 900, [[0, 0], [100, -450], [150, 450], [-350, 300], [-250, -100], [250, 50]], 4);
view('reef_pool', 'reef_pool', [-6150, 14320], 460, [[0, 0], [-250, 90], [250, -90], [-120, -40], [130, 20], [-380, 150]], 1);
view('mouth', 'limpopo', [-28600, 23500], 900, [[0, 0], [-500, 300], [500, -300], [900, -900], [-900, 700], [200, 200]], 1);
view('bend_low', 'limpopo', [-29200, 16000], 900, [[0, 0], [-300, -1000], [700, 700], [500, 1500], [-600, -1800], [300, 300]], 1);
view('bend_high', 'limpopo', [-20300, 5000], 900, [[0, 0], [-800, 0], [900, 400], [1500, 900], [-1200, 800], [300, 200]], 1);
view('fields_west', 'limpopo_fields', [-24300, 9300], 700, [[0, 0], [-350, 200], [350, -200], [200, 350], [-200, -350], [0, 200]], 1);
view('fields_town', 'limpopo_fields', [-14750, 4750], 700, [[0, 0], [-300, -250], [350, 250], [200, -200], [-200, 250], [0, 350]], 1);

// ---------------------------------------------------------------- the bridge over the Limpopo at Xai-Xai: 1964, by Edgar Cardoso, two gates that stand in the river, 120 m between them and 35 m on each side, a deck of 7.2 m hung from steel cables; one gate fell in 1989 and was built again in the nineties (hpip.org, edgarcardosomoz.com). Its line is OpenStreetMap's. The height of the gates and of the deck, and how the cables fan out, are a guess.
{ const A = [-16305, 3680], Z = [-16230, 4262], l = hypot(Z[0] - A[0], Z[1] - A[1]), u = [(Z[0] - A[0]) / l, (Z[1] - A[1]) / l], v = [-u[1], u[0]], mid = [-16255.2, 4066.5];
  SITES.push({ name: 'limpopo_bridge', id: 'limpopo_bridge', xz: mid, r: 420, far: 8000, reach: 4200, size: 190, *build(S) {
    const b = S.b, H = S.H, W = 8.6, DECK = 9.5, T = 31, CON = '#cdc8ba', at = (s, k, y) => [u[0] * s + v[0] * k, y, u[1] * s + v[1] * k], ry = atan2(-v[1], v[0]); // s: metres from the middle, towards the town
    const deckY = s => DECK + .9 * max(0, 1 - (s / 95) ** 2), P = [], END = 300;
    for (let s = -END; s <= END; s += s < -95 || s >= 95 ? 20.5 : 19) { const p = at(s, 0, 0), g = H(p[0], p[2]) + .12, e = max(0, (Math.abs(s) - 95) / (END - 95)); P.push(at(s, 0, Math.abs(s) <= 95 ? deckY(s) : lerp(DECK, g, e * e * (3 - 2 * e)))); }
    const rib = (k0, y0, k1, y1, c, kind, p, all) => { const Q = all ? P : P.filter(q => Math.abs(q[0] * u[0] + q[2] * u[1]) <= 96), n = Q.length - 1; b.set(c, kind, p); for (const f of [0, 1]) b.grid((i, j) => { const e = i ^ f, k = e ? k1 : k0, y = e ? y1 : y0; return [Q[j][0] + v[0] * k, Q[j][1] + y, Q[j][2] + v[1] * k]; }, 1, n); };
    rib(-W / 2, 0, W / 2, 0, '#5b5853', K.concrete, .2, true); rib(-W / 2, -.35, W / 2, -.35, '#8f8a7e', K.concrete, .3); for (const s of [-1, 1]) { rib(s * W / 2, -.35, s * W / 2, .25, CON, K.concrete, .3); rib(s * W * .36, -1.9, s * W * .36, -.35, '#7f8a86', K.paint, .4); rib(s * W * .42, .06, s * W * .42, .12, '#dcd8ca', K.paint, 0, true); } yield; // the slab on its two steel girders
    for (const s of [-1, 1]) { b.set('#d9d5c8', K.paint, .4); rib(s * W * .49, .95, s * W * .49, 1.05, '#d9d5c8', K.paint, .3); for (let q = -94; q <= 94; q += 4) b.bar(at(q, s * W * .49, deckY(q)), at(q, s * W * .49, deckY(q) + 1.05), .035, 3); } yield;
    // the ramps: banks of earth under the road on both sides
    b.set('#8b8a55', K.dirt, .5); for (const q of [-1, 1]) for (const s of [-1, 1]) { const Q = P.filter(p => (p[0] * u[0] + p[2] * u[1]) * q >= 94); for (const f of [0, 1]) b.grid((i, j) => { const e = i ^ f, h = Q[j][1], k = s * (W / 2 + e * max(.2, h - 1) * 1.6), x = Q[j][0] + v[0] * k, z = Q[j][2] + v[1] * k; return [x, e ? min(h - .1, H(x, z) - .3) : h - .06, z]; }, 1, Q.length - 1); } yield;
    // the end piers, and the two gates in the water: legs that lean in a little, a beam below the road and one across the top
    for (const s of [-95, 95]) { const c = at(s, 0, 0); b.push(c[0], 0, c[2], ry); b.set(CON, K.concrete, .5); const g = H(c[0], c[2]) - 2; b.box(0, g, 0, W + 1.4, DECK - .4 - g, 2.2); b.pop(); }
    for (const s of [-60, 60]) { const c = at(s, 0, 0), g = min(-2, H(c[0], c[2]) - 1); b.push(c[0], 0, c[2], ry); b.set('#a9a496', K.concrete, .6); b.box(0, g, 0, W + 7, 2.2 - g, 6); b.set(CON, K.concrete, .35); for (const k of [-1, 1]) for (let i = 0; i < 6; i++) { const y0 = lerp(2.2, T, i / 6), y1 = lerp(2.2, T, (i + 1) / 6), x0 = lerp(6.2, 4.9, i / 6) * k, x1 = lerp(6.2, 4.9, (i + 1) / 6) * k, w0 = lerp(.95, .65, i / 6), w1 = lerp(.95, .65, (i + 1) / 6), a = [[x0 - w0, y0, w0 * 1.3], [x0 + w0, y0, w0 * 1.3], [x0 + w0, y0, -w0 * 1.3], [x0 - w0, y0, -w0 * 1.3]], q = [[x1 - w1, y1, w1 * 1.3], [x1 + w1, y1, w1 * 1.3], [x1 + w1, y1, -w1 * 1.3], [x1 - w1, y1, -w1 * 1.3]]; for (let e = 0; e < 4; e++) b.quad(a[e], a[(e + 1) % 4], q[(e + 1) % 4], q[e]); } b.box(0, DECK - 3.6, 0, 11.4, 1.5, 2); b.box(0, T - 1.6, 0, 11.2, 1.8, 1.9); b.pop(); } yield;
    b.set('#8d8f8c', K.gloss, .4); for (const q of [-1, 1]) for (const k of [-1, 1]) for (const [d, y] of [[14, T - 6], [28, T - 3.5], [42, T - 1.2]]) { const top = at(q * 60, k * 4.9, y); b.bar(top, at(q * (60 - d), k * W * .5, deckY(60 - d)), .11, 5); b.bar(top, at(q * min(95, 60 + d * .82), k * W * .5, deckY(min(95, 60 + d * .82))), .11, 5); } yield;
    S.traffic(P, [[-2, 1, 11], [2, -1, 11]], 4200, [85, 62, 52][quality.level]); // one lane each way, on the left
    S.tops = [at(-60, 0, T), at(60, 0, T), at(0, 0, DECK + 2), at(-95, 0, DECK), at(95, 0, DECK), at(-30, 0, DECK), at(30, 0, DECK)]; },
  points: S => S.tops }); }

// ---------------------------------------------------------------- the lighthouse of Boa Paz: 1940, a round white tower of eight metres with a red lantern on the highest dune (accommodationmozambique.co.za, ibiblio.org/lighthouse), three white flashes every ten seconds. The low house beside it is on the map, its look is a guess
SITES.push({ name: 'boa_paz_light', id: 'boa_paz_light', xz: [38104, -2576], r: 110, far: 9000, reach: 3400, size: 12, *build(S) {
  const b = S.b, g = S.H(0, 0), W = '#f1ede3', R = '#b5362a';
  b.push(0, g, 0, -.5); b.set('#b9b1a0', K.concrete, .5); b.box(0, -1.6, 0, 5, 2.1, 5); b.set(W, K.wall, .4); b.lathe([[1.75, .5], [1.5, 6.2]], 24); b.set('#dcd6c8', K.paint, .6); b.lathe([[1.5, 6], [2.15, 6.5], [2.15, 6.8]], 24); b.disc(0, 6.8, 0, 2.15, 24); gallery(b, 6.8, 2.05, 14, .95, '#8d867a'); lantern(b, 6.9, 1.05, 1.5, R, 8, 10); door(b, 0, .5, 1.78, .9, 2, 0, '#6a4a3a'); win(b, 0, 4.2, 1.62, .5, .8, 0, { frame: '#8a7f6c' }); yield;
  b.set('#b9b1a0', K.concrete, .5); b.box(8.5, -1.6, 2, 9.4, 1.9, 6.4); b.set(W, K.wall, .5); b.box(8.5, .3, 2, 8.6, 2.9, 5.6); b.set('#8f8f88', K.tile, .5); b.hip(8.5, 3.2, 2, 8.6, 5.6, 1.1, { over: .5 }); for (const x of [6, 11]) win(b, x, 1.8, 4.83, .9, 1.1, 0, { frame: '#7f8a86' }); door(b, 8.5, .3, 4.83, .95, 2.05, 0, '#6a4a3a'); b.pop(); yield;
  S.g.set('#d9c69c', K.dirt); S.g.patch(2, -2, 17, 15, S.H, { inner: .5, cover: .7 }); S.g.strip([[2, -14], [-8, -60], [-14, -100]], 2.6, S.H, { edge: 1.4, cover: .7, step: 5 });
  const T = []; for (let i = 0; i < [20, 36, 60][quality.level]; i++) { const a = S.r() * 2 * PI, e = 21 + 70 * sqrt(S.r()), x = cos(a) * e, z = sin(a) * e, w = 2 + 3 * S.r(); if (S.H(x, z) < 3) continue; T.push([S.r() < .5 ? 'milkwood' : 'thicket', x, z, { width: w, height: w * (.45 + .25 * S.r()) }]); } S.plants(T); S.lamp = [0, g + 7.8, 0]; },
  points: S => [S.lamp, [0, S.lamp[1] - 3, 0], [0, S.lamp[1] - 7, 2], [8, S.lamp[1] - 5, 3]] });

// circles (metres from the place) where no generic building may be drawn, because the real one stands here
export const KEEP = { airfield: AIRFIELD.keep, boa_paz_light: [[0, 0, 26]], limpopo_bridge: [[-13, -200, 16], [0, 0, 60], [20, 150, 14], [30, 230, 12]] };
