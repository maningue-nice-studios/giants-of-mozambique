// The places of the flight over the Niassa Reserve. How a place is written: js/scenery/landmarks/parts.js
import { K } from '../../js/scenery/landmarks/kit.js';
import { AIRFIELD, RUNWAY } from './airfield.js';
import { HONEY } from './clear.js';
import { rng } from '../../js/shared.js';
const { PI, sin, cos } = Math;
export const SITES = [AIRFIELD];
export const KEEP = { airfield: AIRFIELD.keep };
export { RUNWAY };
const view = (name, id, xz, size, pts, up = 2, reach = 4600) => SITES.push({ name, id, xz, r: 60, far: 7000, reach, size, points: S => pts.map(([x, z]) => [x, S.H(x, z) + up, z]) });

// ---------------------------------------------------------------- places that are there already, in the land and the houses
view('mecula', 'mecula', [-3450, -13250], 560, [[0, 0], [-300, -260], [260, 300], [260, -260], [-260, 260], [40, 40]], 4);
view('serra_east', 'serra', [-6900, -14600], 1100, [[0, 0], [-620, -420], [620, 520], [420, -500], [-420, 460], [60, 60]], 6, 5400);
view('serra_cliffs', 'serra', [-8700, -16000], 1100, [[0, 0], [-500, -620], [300, 700], [420, -400], [-420, 360], [60, 60]], 6, 5400);
view('domes_north', 'domes', [-16200, -5900], 760, [[0, 0], [-460, -300], [460, 260], [300, -340], [-300, 340], [60, 60]], 6, 5200);
view('domes_south', 'domes', [-14600, -1800], 520, [[0, 0], [-300, -220], [300, 220], [220, -260], [-220, 260], [60, 60]], 6, 4600);
view('lugenda_sand', 'lugenda', [5450, 11150], 520, [[0, 0], [-120, 280], [160, -300], [200, 80], [-160, -60], [40, 40]], 1);
view('lugenda_bend', 'lugenda', [7600, 6800], 520, [[0, 0], [-260, 160], [260, -180], [120, 200], [-120, -160], [40, 40]], 1);
view('lugenda_east', 'lugenda', [12600, 4300], 520, [[0, 0], [-280, 120], [280, -120], [120, 180], [-120, -180], [40, 40]], 1);
view('rocks_north', 'rocks', [15200, 5400], 760, [[0, 0], [-300, -480], [300, 480], [360, -260], [-360, 260], [60, 60]], 8, 4800);
view('rocks_middle', 'rocks', [15700, 9000], 760, [[0, 0], [-300, -480], [300, 480], [420, -260], [-360, 260], [60, 60]], 8, 4800);
view('rocks_east', 'rocks', [17300, 9000], 520, [[0, 0], [-240, -300], [240, 300], [260, -200], [-260, 200], [60, 60]], 8, 4800);
view('woods_red', 'woods', [-8700, 4600], 700, [[0, 0], [-420, -300], [420, 300], [300, -340], [-300, 340], [60, 60]], 8);
view('woods_home', 'woods', [3500, -5600], 700, [[0, 0], [-420, -300], [420, 300], [300, -340], [-300, 340], [60, 60]], 8);

// ---------------------------------------------------------------- the honey trees: one tall tree of the miombo each, a nest in the fork, the smoking bundle on a long pole, and the bird that showed the way
const honeyTree = (b, S, seed) => {
  const R = rng(seed * 131 + 7), y = S.H(0, 0), h = 11 + 2 * R(), fork = 5.4 + R(), bark = '#8a7a68', tips = [], puff = (p, w, c) => { b.set(c, K.leaf, .7); b.push(p[0], p[1], p[2], R() * 6, R() * .4); b.lathe([[0, -.42 * w], [w * .75, -.26 * w], [w, 0], [w * .7, .3 * w], [0, .42 * w]], 8); b.pop(); };
  b.push(0, y, 0); b.set(bark, K.paint, .6); b.lathe([[.62, -.6], [.44, .4], [.36, 2.5], [.32, fork]], 10);
  for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + R() * .6, l = 2.6 + 1.6 * R(), p0 = [0, fork - .2, 0], p1 = [sin(a) * l * .55, fork + (h - fork) * .5, cos(a) * l * .55], p2 = [sin(a) * l * 1.25, h - .8 + R() * .6, cos(a) * l * 1.25]; b.set(bark, K.paint, .6); b.bar(p0, p1, .17, 5); b.bar(p1, p2, .10, 5); tips.push(p2, [p1[0] * 1.5, h - .5, p1[2] * 1.5]); }
  tips.push([0, h + .2, 0]); for (const q of tips) for (let i = 0; i < 15; i++) { const a = R() * 6.3, d = 1.75 * Math.sqrt(R()); puff([q[0] + sin(a) * d, q[1] + (R() - .45) * 1.1 - d * .22, q[2] + cos(a) * d], .26 + .34 * R(), ['#5f6b30', '#7d5a2c', '#6e4524', '#6f6c30', '#8a6430'][R() * 5 | 0]); }
  b.set('#3a2a1a', K.paint, .4); b.push(.42, fork - .5, .1); b.lathe([[0, -.45], [.26, -.2], [.3, .1], [0, .45]], 8); b.pop(); // the nest
  b.set('#a08058', K.wood, .4); b.bar([2.2, .9, 1.4], [.75, fork - .7, .35], .035, 5); b.set('#4d5a2c', K.leaf, .6); b.push(.75, fork - .6, .35); b.lathe([[0, -.35], [.24, -.1], [.26, .2], [0, .42]], 8); b.pop(); b.set('#ff9a3c', K.lamp, .5); b.push(.75, fork - .16, .35); b.lathe([[0, -.1], [.12, 0], [0, .16]], 6); b.pop(); // the bundle on its pole
  b.set('#8a7a66', K.paint, .3); b.push(-1.4, fork + .6, 1.6); b.lathe([[0, -.09], [.06, -.03], [.055, .06], [0, .12]], 7); b.pop(); // the honeyguide waits: it wants the wax
  b.pop(); S.smoke = [.75, y + fork, .35];
};
HONEY.forEach(([x, z], i) => SITES.push({ name: 'honey_' + i, xz: [x, z], r: 12, far: 5200, *build(S) { honeyTree(S.b, S, i); yield; },
  update(dt, t, S) { const r = Math.random; if (r() < dt * 5) S.fx.drop(x + S.smoke[0], S.smoke[1], z + S.smoke[2], .8 + r() * .8, 1.1 + r() * .7, -.5 + r() * .5, 7 + 4 * r(), .5, 3.4 + 2.4 * r(), .022, -.03); } }));
