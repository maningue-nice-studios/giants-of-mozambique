// The places of the flight from Macaneta to Calanga. How a place is written: js/scenery/landmarks/parts.js
import { K } from '../../js/scenery/landmarks/kit.js';
import { AIRFIELD, RUNWAY } from './airfield.js';
import { road } from '../../js/scenery/landmarks/road.js';
import { quality } from '../../js/shared.js';
import PLACE from './place.js';
const { max, min, hypot, atan2 } = Math, lerp = (a, b, t) => a + (b - a) * t;
export const SITES = [AIRFIELD];
export { RUNWAY };
const around = (list, up = 2) => S => list.map(([x, z]) => [x, max(up, S.H(x, z) + up), z]);
const view = (name, id, xz, size, list, up, far = 6000, reach = 3800) => SITES.push({ name, id, xz, r: 60, far, reach, size, points: around(list, up) });

// ---------------------------------------------------------------- the road from the bridge over the plain to the beach
SITES.push(road({ name: 'macaneta_road', speed: 12, gap: 160, path: [[-19696, 26384], [-19415, 26378], [-19275, 26354], [-19193, 26327], [-19094, 26305], [-18807, 26264], [-18744, 26251], [-17547, 25966], [-17153, 25874], [-17121, 25872], [-16829, 25900], [-16340, 25959], [-16124, 25993], [-16074, 26017], [-16049, 26036], [-16022, 26064], [-15836, 26333], [-15813, 26355], [-15219, 26814], [-15167, 26844]] }));

// ---------------------------------------------------------------- river, lakes, dunes and spit
view('incomati_north', 'incomati', [-16900, 13400], 900, [[0, 0], [-400, -500], [400, 500], [-300, 600], [300, -700], [0, 300]], 1);
view('incomati_mouth', 'incomati', [-16200, 33700], 900, [[0, 0], [-500, 300], [300, -600], [100, 700], [-900, 400], [300, 200]], 1);
view('black_lake', 'black_lake', [9500, -6700], 1000, [[0, 0], [-900, 500], [900, -400], [500, 300], [-300, 500], [300, -900]], 1);
view('phati', 'lagoa_phati', [13400, -8700], 1300, [[0, 0], [-1100, 700], [1000, -1000], [600, 300], [-600, -500], [0, 700]], 1);
view('dune_lake', 'dune_lake', [21000, -13150], 700, [[0, 0], [-300, 0], [380, -50], [450, -300], [-50, -380], [150, 80]], 3);
for (const [n, x, z] of [['a', 18500, -10900], ['b', 21700, -12700], ['c', 24900, -14200]]) view('calanga_dunes_' + n, 'calanga_dunes', [x, z], 900, [[0, 0], [-450, 250], [450, -250], [-200, -250], [250, 200], [0, 100]], 4);
view('spit_tip', 'spit_tip', [-13350, 41250], 600, [[0, 0], [300, 280], [-450, -350], [-250, 100], [-100, -500], [100, 100]], 1);
view('mangroves', 'mangrove_island', [-16950, 38100], 900, [[0, 0], [-250, -500], [-200, 600], [300, 300], [300, -500], [100, 1000]], 3);

// ---------------------------------------------------------------- the trees of the pelicans on the mangrove island: the birds sit in their crowns, see place.js
for (const [n, r] of PLACE.birds.roosts.entries()) if (r[2].trees) SITES.push({ name: 'roost_' + n, xz: r[0], r: 90, far: 3600, *build(S) { S.plants(r[2].trees.map(([x, z, height, width], i) => [i % 3 ? 'milkwood' : 'thicket', x, z, { width, height }])); } });

// ---------------------------------------------------------------- the bridge of Marracuene to Macaneta: opened in 2016 in the place of a ferry, three hundred metres long, eleven wide, seven above the water (clubofmozambique.com). Its line is OpenStreetMap's. The number of piers and the railings are a guess.
{ const A = [-19960, 26150], Z = [-19715, 26375], l = hypot(Z[0] - A[0], Z[1] - A[1]), u = [(Z[0] - A[0]) / l, (Z[1] - A[1]) / l], v = [-u[1], u[0]], mid = [(A[0] + Z[0]) / 2, (A[1] + Z[1]) / 2], HALF = 150, END = 235;
  SITES.push({ name: 'macaneta_bridge', id: 'macaneta_bridge', xz: mid, r: 320, far: 8000, reach: 4200, size: 170, *build(S) {
    const b = S.b, H = S.H, W = 11, DECK = 8.6, CON = '#d3cfc3', at = (s, k, y) => [u[0] * s + v[0] * k, y, u[1] * s + v[1] * k], ry = atan2(-v[1], v[0]), P = []; // s: metres from the middle, towards Macaneta
    for (let s = -END; s <= END; s += s < -HALF || s >= HALF ? 17 : 15) { const p = at(s, 0, 0), g = H(p[0], p[2]) + .12, e = max(0, (Math.abs(s) - HALF) / (END - HALF)); P.push(at(s, 0, Math.abs(s) <= HALF ? DECK + .5 * (1 - (s / HALF) ** 2) : lerp(DECK, g, e * e * (3 - 2 * e)))); }
    const along = q => q[0] * u[0] + q[2] * u[1], rib = (k0, y0, k1, y1, c, kind, p, all) => { const Q = all ? P : P.filter(q => Math.abs(along(q)) <= HALF + 1), n = Q.length - 1; b.set(c, kind, p); for (const f of [0, 1]) b.grid((i, j) => { const e = i ^ f, k = e ? k1 : k0, y = e ? y1 : y0; return [Q[j][0] + v[0] * k, Q[j][1] + y, Q[j][2] + v[1] * k]; }, 1, n); };
    rib(-W / 2, 0, W / 2, 0, '#605d58', K.concrete, .2, true); rib(-W / 2, -.4, W / 2, -.4, '#8f8b80', K.concrete, .3); for (const s of [-1, 1]) { rib(s * W / 2, -.4, s * W / 2, .3, CON, K.concrete, .3); rib(s * W * .30, -1.7, s * W * .30, -.4, '#b9b4a6', K.concrete, .4); rib(s * W * .36, .06, s * W * .36, .2, '#cfcabb', K.concrete, .3); rib(s * W * .43, .06, s * W * .43, .12, '#e2ddd0', K.paint, 0, true); } yield;
    for (const s of [-1, 1]) { rib(s * W * .49, .98, s * W * .49, 1.1, '#e4e2da', K.paint, .3); for (const q of P) if (Math.abs(along(q)) <= HALF) for (let i = 0; i < 4; i++) { const c = at(along(q) + i * 3.75, s * W * .49, 0); if (along(q) + i * 3.75 <= HALF) b.bar([c[0], q[1], c[2]], [c[0], q[1] + 1.1, c[2]], .04, 3); } } yield;
    for (let s = -HALF; s <= HALF; s += 25) { const c = at(s, 0, 0), g = min(H(c[0], c[2]), 0) - 1.5, top = DECK + .5 * (1 - (s / HALF) ** 2) - 1.7; b.push(c[0], 0, c[2], ry); b.set(CON, K.concrete, .5); b.box(0, top - .9, 0, W - 1.6, .9, 1.5); for (const k of [-3.2, 3.2]) { b.push(k, 0, 0); b.lathe([[.62, g], [.62, top - .9]], 10); b.pop(); } b.pop(); } yield;
    b.set('#8f8a5c', K.dirt, .5); for (const q of [-1, 1]) for (const s of [-1, 1]) { const Q = P.filter(p => along(p) * q >= HALF - 1); for (const f of [0, 1]) b.grid((i, j) => { const e = i ^ f, h = Q[j][1], k = s * (W / 2 + e * max(.2, h - 1) * 1.7), x = Q[j][0] + v[0] * k, z = Q[j][2] + v[1] * k; return [x, e ? min(h - .1, H(x, z) - .3) : h - .06, z]; }, 1, Q.length - 1); } yield; // the ramps: banks of earth
    S.traffic(P, [[-2.2, 1, 11], [2.2, -1, 11]], 4200, [120, 90, 75][quality.level]); // one lane each way, on the left
    S.tops = [at(-85, 0, DECK + 1), at(85, 0, DECK + 1), at(0, 0, DECK + 1.5), at(-60, 0, DECK), at(60, 0, DECK), at(0, 0, 2)]; },
  points: S => S.tops }); }

// circles (metres from the place) where no generic building may be drawn, because the real one stands here
export const KEEP = { airfield: AIRFIELD.keep, macaneta_bridge: [[0, 0, 40], [-85, -78, 40], [85, 78, 40], [-150, -138, 16], [150, 138, 16]] };
