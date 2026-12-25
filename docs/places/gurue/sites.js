// The places of the flight over Gurúè. How a place is written: js/scenery/landmarks/parts.js
import { K } from '../../js/scenery/landmarks/kit.js';
import { win, door } from '../../js/scenery/landmarks/homes.js';
import { AIRFIELD, RUNWAY } from './airfield.js';
import { FIELDS, ORCHARDS } from './fields.js';
import { lerp, quality } from '../../js/shared.js';
const { PI, max, min, sin, cos, atan2, hypot, abs } = Math;
export const SITES = [AIRFIELD, ...FIELDS, ...ORCHARDS];
export const KEEP = { falls: [[0, -200, 46], [0, -110, 46], [0, -20, 46], [0, 70, 46], [0, 160, 46], [0, 250, 46]], house: [[0, 0, 30], [12, 34, 34], [-8, 62, 30], [14, 84, 26]], factory: [[0, 0, 24]] };
export { RUNWAY };
const view = (name, id, xz, size, pts, up = 2, reach = 4600) => SITES.push({ name, id, xz, r: 60, far: 7000, reach, size, points: S => pts.map(([x, z]) => [x, S.H(x, z) + up, z]) });

// ---------------------------------------------------------------- places that are there already, in the land and the houses
view('namuli_north', 'namuli', [6728, -9272], 1250, [[0, 0], [-620, 420], [760, -420], [60, -500], [-420, -120], [420, 60]], 6, 5200);
view('valley_licungo', 'valley', [-1500, -4300], 760, [[0, 0], [-420, -480], [-300, 520], [260, -260], [360, 260], [-560, 60]], 4);
view('valley_upper', 'valley', [-900, -7300], 760, [[0, 0], [-420, -380], [-420, 420], [260, -260], [360, 260], [-560, 60]], 4);
view('plateau', 'plateau', [3850, -6050], 620, [[0, 0], [-360, -200], [360, 200], [200, -300], [-200, 300], [60, 40]], 4);
view('malema', 'malema', [8700, -2500], 760, [[0, 0], [-420, -380], [420, 380], [260, -360], [-260, 360], [60, 60]], 4);
view('town', 'town', [-1350, 3100], 620, [[0, 0], [-400, -300], [400, -260], [160, 360], [-260, 320], [40, -340]], 6);
view('tea_belt', 'tea', [900, 3500], 520, [[0, 0], [-300, -400], [260, 300], [120, -360], [-60, 420], [240, -60]], 1);
view('tea_estate', 'tea', [4600, 2700], 520, [[0, 0], [-400, 160], [360, -160], [160, 330], [260, -330], [-160, -100]], 1);
view('orchard_murrimo', 'orchard', [-10400, -3400], 560, [[0, 0], [-400, -260], [400, 260], [260, -300], [-260, 300], [60, 60]], 4);

// ---------------------------------------------------------------- the Cascata de Namuli on the Licungo: about a hundred metres down a sloping face of rock (Kew, 2009). It follows the bottom of the valley in the height model; the shape of the rock and of the water is drawn freely
const FALL = [[-14, -270], [-6, -226], [4, -184], [-3, -140], [6, -96], [0, -52], [-8, -8], [3, 40], [10, 92], [2, 150], [-6, 214], [2, 280]];
SITES.push({ name: 'falls', id: 'falls', xz: [-2043, -3110], r: 340, far: 7000, reach: 4200, size: 150, *build(S) {
  const b = S.b, H = S.H, r = S.r, at = t => { const i = min(FALL.length - 2, t | 0), f = t - i; return [lerp(FALL[i][0], FALL[i + 1][0], f), lerp(FALL[i][1], FALL[i + 1][1], f)]; }, T = FALL.length - 1, N = 110;
  b.bias = 1; b.set('#6d655a', K.rock, .5); b.grid((i, j) => { const [x, z] = at(j / N * T), k = i / 8 - .5, w = 46 + 12 * sin(j * .37) + 8 * sin(j * .91), X = x + k * w; return [X, H(X, z) + (abs(k) > .45 ? -.8 : .7 + .5 * sin(i * 2.1 + j * .8)), z]; }, 8, N); yield; // the wet rock
  // the water: threads that part and meet again
  for (const [o, w, p] of [[0, 9, 0], [-9, 4, 1.7], [8, 4.4, 3.1], [15, 2.2, 4.4], [-15, 1.8, 5.2]]) { b.set(o ? '#e9edea' : '#f6f7f3', K.paint, 0); b.grid((i, j) => { const [x, z] = at(j / N * T), k = i / 3 - .5, W = w * (.65 + .5 * sin(j * .31 + p) ** 2 + .25 * sin(j * 1.3 + p)), X = x + o * (.7 + .5 * sin(j * .13 + p)) + k * W; return [X, H(X, z) + 1.35 + .25 * sin(i * 3 + j * 2.2), z]; }, 3, N, { shade: (i, j) => .98 + .2 * sin(j * 2.7 + i * 1.9 + p) }); } yield;
  for (let i = 0; i < 46; i++) { const [x, z] = at(r() * T), s = (r() < .5 ? -1 : 1) * (12 + 16 * r()), q = 1.2 + 3 * r(); b.set(['#6f675b', '#7d7467', '#5f594f'][i % 3], K.rock, .5); b.boulder(x + s, H(x + s, z) + .2, z, q * 1.3, q * .8, q, 1); } S.line = Array.from({ length: 24 }, (_, i) => { const [x, z] = at(i / 23 * T); return [x, H(x, z) + 1.6, z]; }); },
  update(dt, t, S) { const fx = S.fx, r = Math.random; S.due = (S.due || 0) + min(dt, .1) * [16, 30, 48][quality.level]; const n = S.due | 0; S.due -= n; for (let i = 0; i < n; i++) { const q = S.line[r() * 23 | 0], x = q[0] - 2043 + (r() - .5) * 16, z = q[2] - 3110 + (r() - .5) * 16; fx.drop(x, q[1] + r(), z, (r() - .5) * 2, 1 + 2 * r(), 5 + 4 * r(), 1.2 + .8 * r(), 1.2, 4 + 3 * r(), .5, 6, r() * .1); } if (r() < dt * 3) { const q = S.line[20]; fx.drop(q[0] - 2043, q[1] + 3, q[2] - 3110, (r() - .5) * 3, 2 + 2 * r(), 2, 7, 9, 24, .1, .6); } },
  points: S => [2, 6, 10, 14, 18, 22].map(i => S.line[i]) });

// ---------------------------------------------------------------- the Casa dos Noivos: an empty house high above the tea, where couples used to have their pictures taken (Lonely Planet). On which hill it stands, and what is left of it, is a guess
SITES.push({ name: 'house', id: 'house', xz: [-3600, 60], r: 60, far: 5000, reach: 3000, size: 20, *build(S) {
  const b = S.b, y = max(S.H(-7, -5), S.H(7, 5), S.H(-7, 5), S.H(7, -5), S.H(0, 0)) + .5, low = min(S.H(-9, -7), S.H(9, 7), S.H(-9, 7), S.H(9, -7)) - 1; b.set('#8d8474', K.stone, .4); b.box(0, low, 0, 20, y - low, 15); b.push(0, y, 0, .3); const W = '#d9d0bb';
  b.set(W, K.wall, .85); const wall = (x, z, w, d, h) => b.box(x, 0, z, w, h, d, { ao: .9 }); // four walls with the holes of windows; the roof is gone but for its beams
  for (const z of [-4.4, 4.4]) { wall(-6, z, 3, .35, 3.4); wall(-2.1, z, 1.8, .35, 3.4); wall(2.1, z, 1.8, .35, 3.1); wall(6, z, 3, .35, z > 0 ? 2.4 : 3.4); wall(0, z, 15, .35, .9); wall(-2.6, z, 9.8, .36, .45); b.push(-2.2, 2.7, 0); b.box(0, 0, z, 10.6, .7, .36); b.pop(); }
  for (const x of [-7.4, 7.4]) { wall(x, 0, .35, 9.1, 3.4); for (const k of [[-4.4, 3.4], [4.4, 3.4]]) b.tri([x, 3.4, -4.5], [x, 3.4, 4.5], [x, 5.6, 0]); } wall(1, 0, .3, 8.6, 3);
  b.set('#5a4636', K.wood, 1); for (let x = -7; x <= 7; x += 2) for (const k of [-1, 1]) if ((x + 7) % 6 || k > 0) b.bar([x, 3.3, k * 4.7], [x, 5.5, 0], .09, 4); b.bar([-7.4, 5.55, 0], [7.4, 5.55, 0], .11, 4); b.set('#8a4a34', K.rust, .3); b.quad([-7.4, 3.45, 4.8], [-2.6, 3.45, 4.8], [-2.6, 5.68, 0], [-7.4, 5.68, 0]);
  b.set('#b9ae98', K.stone, .5); for (let i = 0; i < 6; i++) b.box(0, -.5 - i * .3, 6 + i * .5, 4, .32, .5); b.set('#7a7264', K.stone, .6); for (let i = 0; i < 16; i++) b.boulder((S.r() - .5) * 17, .1, (S.r() - .5) * 13, .4, .25, .35, 1); b.pop(); S.y = y; },
  points: S => [[-7, S.y, 4], [7, S.y, 4], [0, S.y + 5.6, 0], [-7, S.y + 3, -4], [7, S.y + 3, -4]] });

// ---------------------------------------------------------------- the tea factory: the yard and its halls are the map's; the long loft where the leaves wither, the chimney and its smoke are a sketch
SITES.push({ name: 'factory', id: 'factory', xz: [1235, 4775], r: 160, far: 5600, reach: 3200, size: 130, *build(S) {
  const b = S.b, H = S.H, hall = (x, z, w, d, h, ry, roof) => { const y = min(H(x - w / 2, z), H(x + w / 2, z), H(x, z + d / 2), H(x, z - d / 2)); b.push(x, y - 1, z, ry); b.set('#e4ddcb', K.wall, .5); b.box(0, 0, 0, w, h + 1, d); b.set('#2a3036', K.glass); for (const k of [-1, 1]) for (let l = 0; l < (h > 7 ? 3 : 1); l++) for (let i = -w / 2 + 3; i < w / 2 - 2; i += 4) { const y0 = 2.4 + l * 3.1, z0 = k * (d / 2 + .04); if (k > 0) b.quad([i, y0, z0], [i + 2.8, y0, z0], [i + 2.8, y0 + 1.5, z0], [i, y0 + 1.5, z0]); else b.quad([i + 2.8, y0, z0], [i, y0, z0], [i, y0 + 1.5, z0], [i + 2.8, y0 + 1.5, z0]); } b.set(roof, K.sheet, .45); b.gable(0, h + 1, 0, w + 1, d, d * .22, { over: .8 }); b.set('#e4ddcb', K.wall, .5); b.pop(); }, ry = S.def.ry;
  hall(-30, -10, 74, 17, 10.5, -.62, '#a9acab'); yield; hall(24, 32, 60, 20, 6, -.62, '#8f5a42'); yield; hall(52, -14, 30, 14, 5, -.62, '#a9acab');
  const x = 6, z = 6, y = H(x, z); b.push(x, y - 1, z); b.set('#a2573d', K.stone, .1); b.lathe([[1.9, 0], [1.5, 14], [1.25, 27], [1.25, 27], [1.45, 27.2], [1.45, 28.4], [1.0, 28.6]], 18); b.set('#e6dfd0', K.paint, .4); b.lathe([[1.36, 22], [1.33, 23.6]], 18); b.pop(); S.top = [x, y + 27.8, z]; },
  update(dt, t, S) { const r = Math.random; if (r() < dt * 3) S.fx.drop(1235 + S.top[0], S.top[1], 4775 + S.top[2], 3 + r(), 1.8 + r() * .8, -1.2 + r() * .6, 10 + 4 * r(), 1.8, 13 + 6 * r(), .09, -.04); },
  points: S => [[-64, S.H(-64, 14) + 3, 14], [66, S.H(66, 30) + 3, 30], S.top, [0, S.H(0, 0) + 9, -34], [40, S.H(40, 40) + 3, 48]] });
