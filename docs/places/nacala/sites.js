// The places of the flight from Nacala to the Ilha de Mocambique. How a place is written: js/scenery/landmarks/parts.js
import * as THREE from 'three';
import { K } from '../../js/scenery/landmarks/kit.js';
import { AIRFIELD, STRIP, RUNWAY } from './airfield.js';
import { win, door } from '../../js/scenery/landmarks/homes.js';
import { gallery, lantern } from '../../js/scenery/landmarks/parts.js';
import { quality, lerp } from '../../js/shared.js';
const { sin, cos, PI, hypot, atan2, max, min } = Math;
export const SITES = [AIRFIELD, STRIP];
export { RUNWAY };
const view = (name, id, xz, size, pts, up = 2) => SITES.push({ name, id, xz, r: 60, far: 6000, reach: 4200, size, points: S => pts.map(([x, z]) => [x, max(up, S.H(x, z) + up), z]) });
const from = (o, list) => list.map(([x, z]) => [x - o[0], z - o[1]]);

// ---------------------------------------------------------------- places that are there already, in the land, the water and the houses
view('melamo', 'melamo', [10500, -36000], 520, [[0, 0], [-250, 130], [180, 170], [260, 60], [-120, 60], [230, 240]], 2);
view('white_beach', 'white_beach', [12750, -30200], 600, [[0, 0], [-60, -330], [60, 330], [300, 60], [250, -200], [-40, 150]], 2);
view('crusse', 'crusse', [13150, 6250], 620, [[0, 0], [-150, -330], [130, -260], [80, 330], [-280, 120], [160, 60]], 2);
view('quitangonha', 'quitangonha', [12300, 13100], 560, [[0, 0], [250, -260], [-200, 260], [120, -60], [-60, 200], [200, -100]], 3);
view('stone_town', 'stone_town', [2560, 32760], 520, [[0, 0], [260, -230], [-250, 250], [130, 60], [-60, -80], [60, 160]], 6);
view('macuti_town', 'macuti_town', [1830, 33720], 420, [[0, 0], [150, -230], [-60, 220], [150, 60], [-90, -60], [60, 160]], 4);

// ---------------------------------------------------------------- the fort of Sao Sebastiao, begun in 1558 (en.wikipedia.org/wiki/Fort_São_Sebastião_(Mozambique)). Its outline, the court and the church are OpenStreetMap's; how high the walls are, and the low houses in the court, are a guess
{ const C = [3420, 32262], OUT = from(C, [[3410, 32122], [3435, 32158], [3428, 32165], [3452, 32207], [3521, 32265], [3528, 32260], [3546, 32276], [3531, 32294], [3524, 32291], [3501, 32333], [3508, 32338], [3491, 32375], [3438, 32346], [3441, 32336], [3414, 32313], [3373, 32303], [3363, 32331], [3295, 32346], [3291, 32319], [3324, 32285], [3328, 32291], [3379, 32272], [3398, 32237], [3389, 32181], [3383, 32177]]),
    COURT = from(C, [[3414, 32182], [3443, 32214], [3509, 32273], [3484, 32321], [3392, 32286], [3414, 32245]]), LIME = '#c3b496', DARK = '#a2937a';
  SITES.push({ name: 'fort', id: 'fort', xz: C, r: 200, far: 9000, reach: 4600, size: 210, *build(S) {
    const b = S.b, H = S.H, g = max(3, H(0, 0)), T = g + 9.5; S.g0 = T;
    b.set(LIME, K.stone, .8); b.prism(OUT, -1.5, T, { lid: false }); yield; // the walls, straight out of the rock
    b.set(DARK, K.stone, .5); b.wall([...OUT, OUT[0]].map(([x, z]) => [x * .994, z * .994]), 1.1, T + 1.5, T - .2); yield; // the parapet
    { const o = OUT.map(p => new THREE.Vector2(p[0], p[1])), c = COURT.map(p => new THREE.Vector2(p[0], p[1])), all = [...OUT, ...COURT], up = ([x, z]) => [x, T, z]; b.set('#b3a88f', K.concrete, .6); for (const t of THREE.ShapeUtils.triangulateShape(o, [c])) { const [p, q, r] = t.map(i => all[i]), a = (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); a < 0 ? b.tri(up(p), up(q), up(r)) : b.tri(up(p), up(r), up(q)); } } // the way round on top
    let A = 0; COURT.forEach((p, i) => { const q = COURT[(i + 1) % COURT.length]; A += p[0] * q[1] - q[0] * p[1]; }); const R = A > 0 ? COURT : [...COURT].reverse(); // the walls of the court look inwards
    b.set('#d9cdb2', K.stone, .5); R.forEach((p, i) => { const q = R[(i + 1) % R.length]; b.quad([p[0], g - 1, p[1]], [q[0], g - 1, q[1]], [q[0], T, q[1]], [p[0], T, p[1]]); const l = hypot(q[0] - p[0], q[1] - p[1]), n = l / 9 | 0, nx = -(q[1] - p[1]) / l, nz = (q[0] - p[0]) / l; for (let k = 0; k < n; k++) { const f = (k + .5) / n; b.push(lerp(p[0], q[0], f) + nx * .12, g, lerp(p[1], q[1], f) + nz * .12, atan2(nx, nz)); door(b, 0, 0, 0, 1.6, 2.7, 0, '#3f3a33'); b.pop(); } }); yield;
    b.set('#cfc09f', K.dirt, .4); b.prism(COURT, g - .6, g + .12); // the court, where the rain is caught for the cisterns
    const house = (x, z, w, d, h, ry, roof) => { b.push(x - C[0], g, z - C[1], ry); b.set('#ece5d3', K.wall, .6); b.box(0, 0, 0, w, h, d); if (roof) { b.set('#a4553f', K.tile, .6); b.gable(0, h, 0, w, d, d * .32, { over: .4 }); } else { b.set('#cfc6b1', K.concrete, .4); b.box(0, h, 0, w + .4, .5, d + .4); } for (let i = 0; i < w / 6 - 1; i++) win(b, -w / 2 + 4 + i * 6, h * .5, d / 2 + .03, 1, 1.5, 0, { frame: '#7f8a86' }); b.pop(); };
    house(3431, 32224, 33, 17, 8, 1.4, true); house(3452, 32271, 20, 8, 4, -.9, false); house(3470, 32290, 26, 7, 4.4, -.5, false); yield;
    b.set('#4a4742', K.gloss, .2); for (const [x, z, a] of [[3400, 32140, 2.6], [3418, 32140, .4], [3532, 32272, 1.4], [3530, 32284, 1.0], [3486, 32358, .3], [3470, 32352, -.2], [3308, 32330, -1.2], [3312, 32318, -1.7], [3420, 32168, 1.2], [3478, 32234, .8]]) { b.push(x - C[0], T + .9, z - C[1], a, PI / 2 - .05); b.lathe([[.32, -1.4], [.24, 1.6], [.27, 1.7]], 8); b.pop(); } // old guns on the bastions
    S.g.set('#cdbb95', K.dirt); S.g.patch(-60, 10, 60, 90, H, { inner: .5, cover: .6 }); },
  points: S => [[-10, S.g0, -120], [108, S.g0, 14], [70, S.g0, 98], [-112, S.g0, 70], [20, S.g0, 0], [-30, S.g0, -30]] }); }

// ---------------------------------------------------------------- the chapel of Nossa Senhora do Baluarte, 1522, on the rock in front of the fort (en.wikipedia.org/wiki/Chapel_of_Nossa_Senhora_de_Baluarte). Small, white and square; the crown of little points on its edge is drawn freely
SITES.push({ name: 'baluarte', id: 'baluarte', xz: [3552, 32258], r: 40, far: 5000, reach: 3200, size: 17, *build(S) {
  const b = S.b, g = max(1.6, S.H(0, 0)); S.g0 = g; b.push(0, g, 0, .75); b.set('#b9a98c', K.stone, .7); b.box(0, -3, 0, 22, 3.2, 14); b.set('#f1ede2', K.wall, .5); b.box(0, .2, 0, 16, 5.6, 8.6); b.box(-6, .2, 0, 6, 7.4, 9.4); b.box(9.4, .2, 0, 4, 3.4, 5.6);
  for (let i = 0; i < 9; i++) for (const k of [-1, 1]) b.box(-7.4 + i * 1.85, i < 3 ? 7.6 : 5.8, k * (i < 3 ? 4.5 : 4.1), .7, .9, .5, { tx: .3, tz: .3 }); door(b, 11.45, .2, 0, 1.2, 2.3, 1, '#4c3b30'); for (const x of [-1, 3.4]) win(b, x, 3.2, 4.33, .7, 1.1, 0, { frame: '#8a7f6c' }); b.pop(); },
  points: S => [[0, S.g0 + 5, 0], [-6, S.g0 + 7, -5], [6, S.g0 + 5, 5], [6, S.g0 + 1, 6], [-7, S.g0 + 1, -6]] });

// ---------------------------------------------------------------- the palace of Sao Paulo, built in 1640 as a college of the Jesuits, today the museum: red walls round a court. Plan: OpenStreetMap; windows and storeys are a guess
SITES.push({ name: 'palace', id: 'palace', xz: [2765, 32550], r: 70, far: 7000, reach: 3600, size: 62, *build(S) {
  const b = S.b, g = S.H(0, 0), RED = '#9f3d31', TILE = '#b2604a', wing = (x, z, w, d, n) => { b.set(RED, K.wall, .5); b.box(x, -1.5, z, w, 11.2, d); b.set('#efe8d8', K.paint, .3); b.box(x, 9.2, z, w + .7, .5, d + .7); b.set(TILE, K.tile, .5); b.hip(x, 9.7, z, w, d, 2.6, { over: .5 }); for (const y of [1.6, 6]) for (let i = 0; i < n; i++) for (const k of [-1, 1]) win(b, lerp(x - w * .43, x + w * .43, n > 1 ? i / (n - 1) : .5), y + .9, z + k * (d / 2 + .03), 1.2, 2.1, k > 0 ? 0 : 2, { frame: '#efe8d8' }); };
  b.push(0, g, 0, .436); wing(0, -17, 58, 11, 10); wing(0, 17, 58, 11, 10); yield; for (const s of [-1, 1]) { b.push(s * 23.5, 0, 0, PI / 2); wing(0, 0, 24, 11, 4); b.pop(); } yield;
  b.set('#cbb994', K.dirt, .3); b.box(0, -.4, 0, 36, .6, 24); b.set(RED, K.wall, .5); b.box(-34, -1.5, 8, 9, 20, 9); b.set('#efe8d8', K.paint, .3); b.box(-34, 18.5, 8, 9.8, .7, 9.8); b.set(TILE, K.tile, .5); b.hip(-34, 19.2, 8, 9, 9, 4, { over: .3 }); b.set('#2c2723', K.paint, 0); for (const k of [0, 1, 2, 3]) win(b, -34 + [0, 4.53, 0, -4.53][k], 15.5, 8 + [4.53, 0, -4.53, 0][k], 1.6, 2.6, k, { frame: '#efe8d8' }); b.pop(); S.g0 = g; },
  points: S => [[0, S.g0 + 11, 0], [-30, S.g0 + 8, 14], [28, S.g0 + 8, -13], [-30, S.g0 + 20, -4], [18, S.g0 + 3, 22], [-10, S.g0 + 3, -26]] });

// ---------------------------------------------------------------- the old hospital, 1877, neo-classical and white; for years the biggest south of the Sahara (en.wikipedia.org/wiki/Island_of_Mozambique). Its place: OpenStreetMap; the front is drawn freely
SITES.push({ name: 'hospital', xz: [2167, 33206], r: 80, far: 6000, *build(S) {
  const b = S.b, g = S.H(0, 0), W = '#f0ede4'; b.push(0, g, 0, 1.05); b.set(W, K.wall, .5); b.box(0, -1.5, 0, 88, 9.5, 14); b.set('#d9d4c6', K.paint, .3); b.box(0, 8, 0, 89, .9, 15); b.set('#b9b4a8', K.concrete, .5); b.box(0, 8.9, 0, 84, .2, 11); for (let i = 0; i < 16; i++) if (i < 6 || i > 9) for (const k of [-1, 1]) win(b, -41 + i * 5.47, 3.6, k * 7.04, 1.5, 3, k > 0 ? 0 : 2, { frame: '#8fa3ad' }); yield;
  for (const k of [-1, 1]) { b.set(W, K.wall, .4); b.box(0, 0, k * 9.4, 20, .9, 5); for (let i = 0; i < 6; i++) { b.push(-8.6 + i * 3.44, 0, k * 11); b.lathe([[.55, .9], [.46, 7.4]], 10); b.pop(); } b.box(0, 7.4, k * 9.4, 20.6, 1.2, 5.4); b.quad([-10.4, 8.6, k * 12], [10.4, 8.6, k * 12], [.01, 11.8, k * 12], [-.01, 11.8, k * 12]); b.quad([10.4, 8.6, k * 12], [-10.4, 8.6, k * 12], [-.01, 11.8, k * 12], [.01, 11.8, k * 12]); b.set('#cfc9ba', K.paint, .4); for (const s of [-1, 1]) b.quad(...(s * k > 0 ? [[s * 10.4, 8.6, k * 12], [s * 10.4, 8.6, 0], [0, 11.8, 0], [0, 11.8, k * 12]] : [[s * 10.4, 8.6, 0], [s * 10.4, 8.6, k * 12], [0, 11.8, k * 12], [0, 11.8, 0]])); } b.pop(); } });

// ---------------------------------------------------------------- the bridge to the mainland: 3,390 m in all, one lane, finished in 1969 (en.wikipedia.org/wiki/Mozambique_Island_Bridge). Its line is OpenStreetMap's. How high it stands, its piles and the wider places where cars wait for each other are a guess
{ const A = [-1720, 33837], Z = [1662, 34102], mid = [-20, 33971], L = hypot(Z[0] - A[0], Z[1] - A[1]), u = [(Z[0] - A[0]) / L, (Z[1] - A[1]) / L], v = [-u[1], u[0]];
  SITES.push({ name: 'ilha_bridge', id: 'ilha_bridge', xz: mid, r: 1700, far: 10000, reach: 5200, size: 700, *build(S) {
    const b = S.b, H = S.H, D = 5.2, W = 4.6, at = (s, k, y) => [u[0] * s + v[0] * k, y, u[1] * s + v[1] * k], HALF = L / 2, bay = s => { const q = ((s + HALF) % 420) - 210; return Math.abs(q) < 16 ? 3.2 : Math.abs(q) < 24 ? 3.2 * (24 - Math.abs(q)) / 8 : 0; }, Y = s => { const e = max(0, (Math.abs(s) - HALF + 70) / 70), p = at(s, 0, 0); return e ? lerp(D, max(1.6, H(p[0], p[2]) + .15), e * e * (3 - 2 * e)) : D; };
    const P = []; for (let s = -HALF; s <= HALF; s += 8) P.push(s); const n = P.length - 1, rib = (k0, y0, k1, y1, c, kind, p) => { b.set(c, kind, p); for (const f of [0, 1]) b.grid((i, j) => { const e = i ^ f, s = P[j]; return at(s, (e ? k1 : k0)(s), Y(s) + (e ? y1 : y0)); }, 1, n); }, l = s => -W / 2, r = s => W / 2 + bay(s);
    rib(l, 0, r, 0, '#6d6a63', K.concrete, .3); yield; rib(l, -.75, r, -.75, '#8f8b80', K.concrete, .4); rib(l, -.75, l, .32, '#cdc8ba', K.concrete, .4); rib(r, -.75, r, .32, '#cdc8ba', K.concrete, .4); yield;
    b.set('#c4bfb1', K.concrete, .6); for (let s = -HALF + 40; s <= HALF - 40; s += 12) { const c = at(s, 0, 0), g = min(0, H(c[0], c[2])) - 1; b.push(c[0], 0, c[2], atan2(-v[1], v[0])); b.box(0, D - 1.4, 0, W, .7, .9); for (const k of [-1.6, 1.6]) b.box(k, g, 0, .5, D - 1.4 - g, .5); b.pop(); } yield;
    b.set('#d5d1c4', K.paint, .4); for (const [e, k0] of [[l, .12], [r, -.12]]) { for (const y of [.65, 1.05]) b.grid((i, j) => { const s = P[j]; return at(s, e(s) + k0 + (i ? .05 : -.05), Y(s) + y); }, 1, n); for (let s = -HALF; s <= HALF; s += quality.level ? 6 : 12) { const c = at(s, e(s) + k0, Y(s)); b.bar(c, [c[0], c[1] + 1.05, c[2]], .05, 3); } } yield;
    for (let s = -HALF + 20; s < HALF; s += 48) { const c = at(s, l(s) - .1, Y(s)); b.set('#aeb2b0', K.gloss, .3); b.bar(c, [c[0], c[1] + 6, c[2]], .07, 4); b.bar([c[0], c[1] + 6, c[2]], [c[0] + v[0] * 1.2, c[1] + 6.3, c[2] + v[1] * 1.2], .05, 3); } // the lamps of 2013
    S.traffic(P.map(s => at(s, 0, Y(s))), [[0, 1, 9]], 4200, [190, 150, 120][quality.level]); // one lane: this morning the turn belongs to those who go over to the island
    S.tops = [-1, -.55, -.2, .2, .55, 1].map(f => at(f * 330, 0, D + 1)); },
  points: S => S.tops }); }

// ---------------------------------------------------------------- the lighthouse on the island of Goa: 1876, raised in 1923, thirty-one metres, square, of brick, in red and white bands (ibiblio.org/lighthouse/mozs.htm, got2globe.com). The house beside it is a guess; the straight path through the scrub is in the satellite picture
SITES.push({ name: 'goa_light', id: 'goa_light', xz: [8000, 34999], r: 160, far: 9000, reach: 4200, size: 36, *build(S) {
  const b = S.b, g = max(3, S.H(0, 0)), n = 7; S.g0 = g; b.push(0, g, 0, .12); b.set('#c9bfa8', K.stone, .5); b.box(0, -2, 0, 9.4, 2.6, 9.4); for (let i = 0; i < n; i++) { const w = lerp(7, 4.8, i / n), q = lerp(7, 4.8, (i + 1) / n), h = 25.6 / n; b.set(i % 2 ? '#f0ece2' : '#b23a2c', K.paint, .5); b.box(0, .6 + i * h, 0, w, h, w, { tx: q / w, tz: q / w }); }
  b.set('#f0ece2', K.paint, .4); b.box(0, 26.2, 0, 6.4, .5, 6.4); gallery(b, 26.7, 3, 18, 1.0, '#8d867a'); b.box(0, 26.7, 0, 3, 1.2, 3); lantern(b, 27.9, 1.35, 1.9, '#b23a2c', 10, 10); for (const y of [4, 11, 18]) for (const k of [0, 2]) win(b, 0, y, (k ? -1 : 1) * (lerp(3.5, 2.4, y / 26) + .06), .7, 1.2, k, { frame: '#8a7f6c' }); door(b, 0, .6, 3.55, 1.1, 2.2, 0, '#5a4a3a'); b.pop(); yield;
  { const x = -24, z = 12, y = S.H(x, z); b.push(x, y, z, .12); b.set('#e8e1d0', K.wall, .7); b.box(0, -1, 0, 14, 4.4, 8); b.set('#9c5a45', K.tile, .6); b.hip(0, 3.4, 0, 14, 8, 1.8, { over: .4 }); for (let i = 0; i < 3; i++) win(b, -4 + i * 4, 1.7, 4.03, .9, 1.2, 0, { frame: '#7f8a86' }); b.pop(); } yield;
  S.g.set('#dcc9a0', K.dirt); S.g.patch(-8, 4, 26, 20, S.H, { inner: .5, cover: .7 }); S.g.strip([[-10, 4], [-200, -30], [-420, -72]], 2.6, S.H, { edge: 1.2, cover: .7, step: 6 }); },
  points: S => [[0, S.g0 + 30, 0], [0, S.g0 + 22, 0], [0, S.g0 + 14, 0], [0, S.g0 + 3, 0], [-24, S.g0 + 2, 12], [5, S.g0 + 1, 5]] });

// ---------------------------------------------------------------- the harbour of Nacala, one of the deepest on this coast. The quays are OpenStreetMap's; the ships, the boxes and the cranes of this morning are invented
{ const C = [-4300, -21780], BOX = ['#a8452f', '#2f5f8a', '#4f7a4a', '#c9a13a', '#8a8d90', '#7a3f2f', '#d8d4c8'];
  const ship = (b, r, x, z, ry, L, B, hull, load) => { b.push(x, 0, z, ry); // bow towards +x
    b.set(hull, K.paint, .4); const w = t => B / 2 * (t < .1 ? .8 + 2 * t : t > .8 ? Math.sqrt(max(0, 1 - ((t - .8) / .2) ** 2)) : 1); for (const k of [-1, 1]) b.grid((i, j) => { const t = i / 24, y = lerp(-1, 9 + (t > .85 ? (t - .85) * 20 : 0), j); return [(t - .5) * L + (t > .8 ? j * 4 : 0), y, k * w(t) * (j ? 1 : .92)]; }, 24, 1, { flip: k < 0 }); b.quad([-L / 2, -1, -B * .4], [-L / 2, -1, B * .4], [-L / 2, 9, B * .4], [-L / 2, 9, -B * .4]);
    b.set('#8f4a3c', K.paint, .4); b.grid((i, j) => { const t = i / 24; return [(t - .5) * L + (t > .8 ? 4 : 0), 8, (j ? -1 : 1) * w(t)]; }, 24, 1); b.set('#eeeae0', K.paint, .3); b.box(-L * .40, 8, 0, L * .07, 15, B * .8); b.box(-L * .40, 23, 0, L * .06, 3, B * .98); b.set('#2c3a42', K.glass, 0); b.box(-L * .366, 23.8, 0, .3, 1.3, B * .9); b.set('#c0683a', K.paint, .3); b.box(-L * .44, 8, 0, 6, 19, 7);
    if (load) for (let i = 0; i < L * .66 / 13.4 | 0; i++) { const h = 1 + r() * 4 | 0; for (let y = 0; y < h; y++) for (let j = 0; j < B / 2.6 - 1; j++) { b.set(BOX[r() * 7 | 0], K.sheet, .3); b.box(-L * .33 + 7 + i * 13.4, 9 + y * 2.6, -B / 2 + 2 + j * 2.6, 12.2, 2.55, 2.4); } } else for (let i = 0; i < 4; i++) { b.set('#7d8488', K.paint, .4); b.box(-L * .24 + i * L * .17, 8, 0, L * .12, 2.4, B * .7); if (i < 3) { b.set('#d8b13a', K.paint, .3); b.box(-L * .155 + i * L * .17, 8, 0, 2, 13, 2); b.bar([-L * .155 + i * L * .17, 20, 0], [-L * .155 + i * L * .17 + 15, 25, 0], .5, 5); } } b.pop(); };
  SITES.push({ name: 'port', id: 'port', xz: C, r: 560, far: 9000, reach: 4600, size: 380, *build(S) {
    const b = S.b, r = b.r, Q = atan2(433, 648), g = 3.6; // the long quay runs from the north-east to the south-west
    const at = (s, k) => { const x = -4276 - .8315 * s - .5556 * k, z = -21973 + .5556 * s - .8315 * k; return [x - C[0], z - C[1]]; }; // s: metres along the quay, to the south-west; k: out over the water
    { const p = at(20, 24); ship(b, r, p[0], p[1], PI + Q, 210, 30, '#27425c', true); } yield; { const p = [-4600 - 260 - C[0], -20304 - C[1]]; ship(b, r, p[0] + 370, p[1], 1.9, 150, 27, '#6f3a30', false); } yield;
    for (let i = 0; i < [70, 110, 160][quality.level]; i++) { const s = -240 + 13.2 * (r() * 36 | 0), k = -44 - 16 * (r() * 7 | 0) - 2.6 * (r() * 4 | 0), h = 1 + r() * 4 | 0, p = at(s, k), y = max(g, S.H(p[0], p[1])); b.push(p[0], y - .3, p[1], Q); for (let q = 0; q < h; q++) { b.set(BOX[r() * 7 | 0], K.sheet, .3); b.box(0, q * 2.6, 0, 12.2, 2.55, 2.4); } b.pop(); if (i % 40 === 39) yield; }
    S.g.set('#97928a', K.tar); for (const k of [-34, -84, -134]) S.g.strip([at(-300, k), at(318, k)], 58, S.H, { edge: 3, lift: .07, step: 12 });
    for (const s of [-60, 90]) { const p = at(s, -10); b.push(p[0], g - .5, p[1], Q); b.set('#d2582e', K.paint, .3); b.box(0, 0, 0, 12, 3, 10); b.box(0, 3, 0, 5, 22, 5, { tx: .7, tz: .7 }); b.box(-3, 21, 0, 9, 4, 5); b.set('#e6e1d3', K.paint, .3); for (const k of [-1.2, 1.2]) b.bar([2, 22, k], [6, 46, 32 + k], .35, 4); b.bar([0, 33, 0], [6, 46, 32], .12, 3); b.bar([6, 46, 32], [6, 16, 32], .08, 3); b.pop(); } yield;
    S.tops = [at(-230, 0), at(230, 0), at(0, -100), at(-90, 20), at(110, 24), at(150, -120)].map(([x, z]) => [x, 9, z]); },
  points: S => S.tops }); }

// ---------------------------------------------------------------- the sand where the women dance stays free of houses
SITES.push({ name: 'dance', xz: [2700, 33000], r: 20, far: 10, *build() {} });

const disc = (o, list, r) => list.map(([x, z, q]) => [x - o[0], z - o[1], q ?? r]);
export const KEEP = { airfield: AIRFIELD.keep, strip: STRIP.keep, fort: disc([3420, 32262], [[3410, 32160, 45], [3425, 32215, 45], [3465, 32262, 55], [3520, 32280, 34], [3470, 32325, 48], [3400, 32290, 40], [3335, 32315, 48]]), baluarte: [[0, 0, 17]], palace: [[0, 0, 42], [-34, 6, 14]], hospital: disc([2167, 33206], [[2140, 33238, 18], [2154, 33218, 18], [2167, 33206, 18], [2180, 33190, 18], [2192, 33168, 18]]), goa_light: [[0, 0, 22], [-24, 12, 10]], port: disc([-4300, -21780], [[-4180, -21950, 130], [-4350, -21800, 150], [-4250, -21560, 110]]), dance: disc([2700, 33000], [[3230, 32505, 30], [2790, 32490, 26], [1720, 34050, 28]]), ilha_bridge: disc([-20, 33971], [[-1700, 33838, 16], [1650, 34101, 16]]) };
