// Who is on the lake this morning: people who dry kapenta on the shore, canoes with nets, a boat. Places: kilometres along the line of flight, metres to the right of it (- left).
// The second word of each is the key of its title in en.js and pt.js. Where they are is invented.
import { look, rgb, WEAR } from '../../js/scenery/people_kit.js';
const CLOTHS = [['#d98a2b', '#2f5a86'], ['#2f7a5a', '#e0b13c'], ['#7a3f7c', '#e2a13a'], ['#c65a2e', '#3a4c7a'], ['#2f6f8f', '#e6c45a']], any = (r, a) => a[r() * a.length | 0];
const wrapped = r => look(r, 'woman', { young: true, set: L => { const [cloth, scarf] = any(r, CLOTHS); L.col[2] = rgb(any(r, ['#d9cfb8', '#c98a6a', '#8fa3ad', '#b8b27a'])); L.col[3] = rgb(cloth); L.col2[1] = rgb(scarf); L.body = [1, r() * .2, .8 + 2 * 5, 1]; L.fit = [.34, .1, .9, WEAR.skirt + WEAR.doek + r() * .98]; } });
export function people({ strand, motor, paddlers, by, some, kidsAt, waver }) {
  const { sin, cos, PI } = Math, ahead = p => [-sin(p.h), -cos(p.h)];
  // the catch of the night dries on long tables of net: silver from end to end
  const drying = n => S => { const r = S.r, B = S.B, q0 = S.s0; for (let i = 0; i < n; i++) { const u = (i % 3 - 1) * 11, s = q0 + 2 + (i / 3 | 0) * 5.5, p = S.loc(u, s), turn = { at: [p[0], p[1] + .82, p[2]], yaw: S.yawSea }; B.box(8.6, .05, 1.5, '#7d6a4e', turn); B.box(8.2, .035, 1.25, i % 4 === 3 ? '#8f8a78' : '#c9d0d2', { ...turn, at: [p[0], p[1] + .87, p[2]] }); for (const k of [-3.9, 0, 3.9]) { const f = S.loc(u + k, s); B.box(.09, .82, .09, '#6b573c', { at: [f[0], f[1] + .41, f[2]] }); }
      const A = S.put(u + (r() - .5) * 6, s + 1.35, i % 3 === 2 ? 'man' : 'woman', i % 2 ? 'crouch' : 'stand2', { yaw: S.yawSea + (r() - .5) * .5, ...(i % 3 === 2 ? {} : { look: wrapped(r) }) }); if (i === 1) S.star = A; }
    S.folk(-60, 60, q0 - 6, q0 + 14, some(7)); kidsAt(S, 14, some(4)); waver(S.put(4, q0 - 4, 'boy', 'idle'), 'wave2', 1500); waver(S.put(5.6, q0 - 3.6, 'girl', 'idle'), 'wave', 1500); S.track([[-70, q0 - 5], [0, q0 - 3], [70, q0 - 5]]); };
  for (const [km, off, n, s, sea] of SPOTS) strand('kapenta_drying', 'drying', km, off, S => { S.s0 = s; drying(n)(S); }, { s, sea, size: 13, reach: 3000 });
  for (const [km, off] of [[23, 330], [35, 300], [39.6, 330], [56.8, 200], [59.4, 330], [65.6, 280], [71.4, 330]]) { const p = by(km, off); paddlers('canoes', p, ahead(p), some(2), 'kayak'); }
  motor('skiboat', 'passing_boat', 'boat_lake', 28, 380, 4, { at: 1, kind: 0, c: ['#cfcabd', '#8f4a3c'], rx: 160, rz: 60 }); motor('skiboat', 'passing_boat', 'boat_lake', 62.2, 330, 3, { at: 2.4, kind: 1, rx: 160, rz: 60 });
}
export const SPOTS = [[41.2, 535, 6, 22, -1], [44.2, 440, 6, 25, -1], [51, 250, 9, 25, 1], [52.5, 465, 9, 28, 1]]; // [km, metres right, tables, metres from the water, the water on her side of them (-1) or beyond (1)]
