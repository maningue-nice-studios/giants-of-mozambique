// Who is on the lake and on its beaches this afternoon: fishermen with their nets, the small fish drying, children in the water. Places: kilometres along the line of flight, metres to the right of it (- left).
// The second word of each is the key of its title in en.js and pt.js. Where they are is invented.
import { SPOTS, BEACHES } from './spots.js';
import { look, rgb, WEAR } from '../../js/scenery/people_kit.js';
const CLOTHS = [['#d98a2b', '#2f5a86'], ['#2f7a5a', '#e0b13c'], ['#7a3f7c', '#e2a13a'], ['#c65a2e', '#3a4c7a'], ['#2f6f8f', '#e6c45a']], any = (r, a) => a[r() * a.length | 0];
const wrapped = r => look(r, 'woman', { young: true, set: L => { const [cloth, scarf] = any(r, CLOTHS); L.col[2] = rgb(any(r, ['#d9cfb8', '#c98a6a', '#8fa3ad', '#b8b27a'])); L.col[3] = rgb(cloth); L.col2[1] = rgb(scarf); L.body = [1, r() * .2, .8 + 2 * 5, 1]; L.fit = [.34, .1, .9, WEAR.skirt + WEAR.doek + r() * .98]; } });
export function people({ strand, motor, by, some, kidsAt, swimmers, waver }) {
  const { sin, cos, PI } = Math;
  // the usipa of last night dries on long tables of net, silver from end to end
  const drying = n => S => { const r = S.r, B = S.B, q0 = S.s0; for (let i = 0; i < n; i++) { const u = (i % 3 - 1) * 11, s = q0 + 2 + (i / 3 | 0) * 5.5, p = S.loc(u, s), turn = { at: [p[0], p[1] + .82, p[2]], yaw: S.yawSea }; B.box(8.6, .05, 1.5, '#7d6a4e', turn); B.box(8.2, .035, 1.25, i % 4 === 3 ? '#8f8a78' : '#c9d0d2', { ...turn, at: [p[0], p[1] + .87, p[2]] }); for (const k of [-3.9, 0, 3.9]) { const f = S.loc(u + k, s); B.box(.09, .82, .09, '#6b573c', { at: [f[0], f[1] + .41, f[2]] }); }
      const A = S.put(u + (r() - .5) * 6, s + 1.35, i % 3 === 2 ? 'man' : 'woman', i % 2 ? 'crouch' : 'stand2', { yaw: S.yawSea + (r() - .5) * .5, ...(i % 3 === 2 ? {} : { look: wrapped(r) }) }); if (i === 1) S.star = A; }
    S.folk(-60, 60, q0 - 6, q0 + 14, some(7)); kidsAt(S, 14, some(4)); waver(S.put(4, q0 - 4, 'boy', 'idle'), 'wave2', 1500); waver(S.put(5.6, q0 - 3.6, 'girl', 'idle'), 'wave', 1500); S.track([[-70, q0 - 5], [0, q0 - 3], [70, q0 - 5]]); };
  for (const [km, off, n, s, sea] of SPOTS) strand('usipa', 'drying', km, off, S => { S.s0 = s; drying(n)(S); }, { s, sea, size: 13, reach: 3000 });
  // a boat of planks with the net and the lamp, and two dugouts beside it: this is how they fish here
  const team = (km, off, t) => { const at = (km * 1.7) % 6; motor('planked', 'fishers', t, km, off, .5, { rx: 34, rz: 13, at, size: 7 }); motor('dugout', 'fishers', t, km + .024, off - 14, .5, { rx: 30, rz: 9, at: at + .4, size: 5.4 }); motor('dugout', 'fishers', t, km - .022, off + 13, .5, { rx: 30, rz: 9, at: at + .8, size: 5.4 }); };
  for (const [km, off] of [[5.6, 210], [15.4, 190], [26.6, 210], [39.8, 260], [51.2, 200], [67.6, 180], [75.4, 360]]) team(km, off, 'fishers_day');
  for (const [km, off] of [[103, 300], [108, 280], [113.4, 300], [117.2, 280], [120.8, 330]]) team(km, off, 'fishers_evening');
  // the beaches
  const bath = S => { kidsAt(S, 0, some(6)); swimmers(S, [[-40, -12], [36, -14]], some(5)); S.folk(-60, 60, 6, 20, some(11)); waver(S.put(4, 8, 'boy', 'idle'), 'wave2', 1500); waver(S.put(5.6, 8.4, 'girl', 'idle'), 'wave', 1500); S.track([[-80, 11], [0, 9], [80, 11]]); };
  for (const [t, km, off] of BEACHES) strand('beach_morning', t, km, off, bath, { s: 12, sea: km < 84 ? -1 : 1, reach: 3200 });
}
