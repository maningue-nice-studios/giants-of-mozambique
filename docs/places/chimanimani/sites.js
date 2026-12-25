// The places of the flight over Chimanimani. How a place is written: js/scenery/landmarks/parts.js
import { K } from '../../js/scenery/landmarks/kit.js';
import { AIRFIELD, RUNWAY } from './airfield.js';
import { lerp, quality } from '../../js/shared.js';
const { min, max, sin, abs, hypot } = Math;
export const SITES = [AIRFIELD];
export const KEEP = {};
export { RUNWAY };
const view = (name, id, xz, size, pts, up = 2, reach = 4600) => SITES.push({ name, id, xz, r: 60, far: 8000, reach, size, points: S => pts.map(([x, z]) => [x, S.H(x, z) + up, z]) });

// ---------------------------------------------------------------- places that are there already, in the land and the houses
view('dombe', 'dombe', [15300, 13600], 900, [[0, 0], [-800, -300], [800, 100], [300, -500], [-400, 300], [500, 400]], 5, 5200);
view('dombe_north', 'dombe', [15800, 13300], 900, [[0, 0], [-800, 200], [800, 0], [300, 500], [-400, -300], [500, -300]], 5, 5200);
view('moribane', 'moribane', [6000, -8600], 1000, [[0, 0], [-900, -700], [900, -500], [-500, 800], [700, 700], [100, -900]], 8, 6500);
view('wall_west', 'wall', [-19900, -7900], 900, [[0, 0], [-700, -60], [700, 0], [-350, -420], [350, -420], [0, -520]], 3, 5600);
view('binga', 'binga', [-19480, -7260], 620, [[0, 0], [260, 260], [-140, 300], [380, 0], [160, -220], [120, 480]], 3, 4800);
view('plateau_south', 'plateau', [-17800, -500], 620, [[0, 0], [-420, -300], [420, -260], [160, 360], [-260, 320], [40, -340]], 4, 4600);
view('plateau_top', 'plateau', [-20700, -3300], 620, [[0, 0], [-200, -420], [-160, 420], [260, -260], [240, 260], [40, 60]], 4, 4600);
view('gorge', 'gorge', [-10300, 7000], 640, [[0, 0], [-240, -520], [200, -420], [-420, 260], [-160, 480], [120, 160]], 6, 4600);
view('swamp', 'swamp', [2050, 5400], 700, [[0, 0], [-360, -600], [320, -500], [-260, 500], [240, 460], [60, -200]], 1, 4600);

// ---------------------------------------------------------------- the falls of the Mufomodzi, high up and far down. Where the river goes over the edge is in the satellite picture, how deep it falls in the height model; the threads of water and the rocks are drawn freely
const falls = (name, id, xz, line, size, reach, pool) => SITES.push({ name, id, xz, r: 260, far: 8000, reach, size, *build(S) {
  const b = S.b, H = S.H, r = S.r, L = line.map(([x, z]) => [x - xz[0], z - xz[1]]), T = L.length - 1, N = 120;
  const at = t => { const i = min(T - 1, t | 0), f = t - i, p = L[i], q = L[i + 1], l = hypot(q[0] - p[0], q[1] - p[1]) || 1; return [lerp(p[0], q[0], f), lerp(p[1], q[1], f), -(q[1] - p[1]) / l, (q[0] - p[0]) / l]; };
  const on = (t, o) => { const [x, z, nx, nz] = at(t); return [x + nx * o, z + nz * o]; };
  b.bias = 1; b.set('#a39b8d', K.rock, .5); b.grid((i, j) => { const k = i / 8 - .5, w = 27 + 8 * sin(j * .37) + 6 * sin(j * .91), [x, z] = on(j / N * T, k * w); return [x, H(x, z) + (abs(k) > .45 ? -.8 : .7 + .5 * sin(i * 2.1 + j * .8)), z]; }, 8, N); yield; // the wet rock
  for (const [o, w, p] of [[0, 8, 0], [-7, 3.6, 1.7], [6.6, 4, 3.1], [12, 2, 4.4]]) { b.set(o ? '#f4f7f5' : '#ffffff', K.paint, 0); b.grid((i, j) => { const k = i / 3 - .5, W = w * (.65 + .5 * sin(j * .31 + p) ** 2 + .25 * sin(j * 1.3 + p)), [x, z] = on(j / N * T, o * (.7 + .5 * sin(j * .13 + p)) + k * W); return [x, H(x, z) + 1.4 + .25 * sin(i * 3 + j * 2.2), z]; }, 3, N, { shade: (i, j) => .98 + .2 * sin(j * 2.7 + i * 1.9 + p) }); } yield;
  if (pool) { const [x, z, w] = [pool[0] - xz[0], pool[1] - xz[1], pool[2]], y = H(x, z) + 1.2; b.set('#1d3a38', K.gloss, .1); b.push(x, y, z); b.lathe([[w, 0], [w * .7, .05], [0, .06]], 28); b.pop(); } // the dark pool under it
  for (let i = 0; i < 40; i++) { const [x, z] = on(r() * T, (r() < .5 ? -1 : 1) * (11 + 14 * r())), q = 1.2 + 3 * r(); b.set(['#77716a', '#8a847a', '#615c54'][i % 3], K.rock, .5); b.boulder(x, H(x, z) + .2, z, q * 1.3, q * .8, q, 1); }
  S.line = Array.from({ length: 24 }, (_, i) => { const [x, z] = at(i / 23 * T); return [x, H(x, z) + 1.6, z]; }); },
  update(dt, t, S) { const fx = S.fx, r = Math.random; S.due = (S.due || 0) + min(dt, .1) * [16, 30, 48][quality.level]; const n = S.due | 0; S.due -= n; for (let i = 0; i < n; i++) { const k = r() * 23 | 0, q = S.line[k], p = S.line[k + 1], x = q[0] + xz[0] + (r() - .5) * 13, z = q[2] + xz[1] + (r() - .5) * 13; fx.drop(x, q[1] + r(), z, (p[0] - q[0]) * .35, 1 + 2 * r(), (p[2] - q[2]) * .35, 1.2 + .8 * r(), 1.2, 4 + 3 * r(), .45, 6, r() * .1); } if (r() < dt * 3) { const q = S.line[20]; fx.drop(q[0] + xz[0], q[1] + 3, q[2] + xz[1], (r() - .5) * 3, 2 + 2 * r(), (r() - .5) * 3, 7, 9, 22, .08, .6); } },
  points: S => [2, 6, 10, 14, 18, 22].map(i => S.line[i]) });
falls('martins', 'martins', [-13620, -6880], [[-13680, -6667], [-13653, -6708], [-13642, -6757], [-13632, -6800], [-13618, -6845], [-13606, -6890], [-13596, -6930], [-13586, -6975], [-13576, -7020]], 170, 4600, [-13572, -7046, 24]);
falls('gossamer', 'gossamer', [-11080, 4925], [[-11240, 4845], [-11200, 4875], [-11160, 4906], [-11120, 4928], [-11070, 4934], [-11020, 4938], [-10985, 4938]], 130, 4600);
