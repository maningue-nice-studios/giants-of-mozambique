// Who is on the sand and the water this morning. Places: kilometres along the line of flight, metres to the right of it (- left), or world metres {x, z}.
// The second word of each is the key of its title in en.js and pt.js.
import { gatherers } from '../../js/scenery/gatherers.js';
import { look, rgb, WEAR } from '../../js/scenery/people_kit.js';
const CLOTHS = [['#d98a2b', '#2f5a86'], ['#2f7a5a', '#e0b13c'], ['#7a3f7c', '#e2a13a'], ['#c65a2e', '#3a4c7a'], ['#2f6f8f', '#e6c45a']], any = (r, a) => a[r() * a.length | 0];
const wrapped = r => look(r, 'woman', { young: true, set: L => { const [cloth, scarf] = any(r, CLOTHS); L.col[2] = rgb(any(r, ['#d9cfb8', '#c98a6a', '#8fa3ad', '#b8b27a'])); L.col[3] = rgb(cloth); L.col2[1] = rgb(scarf); L.body = [1, r() * .2, .8 + 2 * 5, 1]; L.fit = [.34, .1, .9, WEAR.skirt + WEAR.doek + r() * .98]; } });
export function people({ strand, sail, fleet, motor, paddlers, by, some, kidsAt, swimmers, waver, W3 }) {
  const { sin, cos, PI } = Math, ahead = p => [-sin(p.h), -cos(p.h)], IN = -Math.PI / 2;
  // low water between Ibo and Quirimba: people walk over the sand, one behind the other
  const crossing = (n, q) => S => { const r = S.r; for (let i = 0; i < some(n); i++) { const f = .22 + i / n * .36 + r() * .02, k = r(), A = S.walk([[-170, q - 1 + r() * 2], [0, q + 1 + r() * 2], [170, q - 1 + r() * 2]], k < .55 ? 'woman' : 'man', 'walk', 1.15, { from: f, dir: 1, exact: true, ...(k < .55 ? { look: wrapped(r) } : {}) }); if (i === n >> 1) S.star = A; if (i % 4 === 1) S.withChild(A); } waver(S.put(12, q - 5, 'boy', 'idle'), 'wave2', 1500); S.track([[-180, q], [0, q + 2], [180, q]]); S.track([[-180, q + 2], [0, q], [180, q + 3]]); };
  for (const [km, off, n, q, t] of [[49.4, 350, 16, 354, 'walk_sand'], [51.6, 330, 12, 25, 'walk_sand'], [55.3, 350, 12, 162, 'walk_sand']]) strand('walkers', t, km, off, crossing(n, q), { s: q, size: 14, reach: 3400 });
  // low water: women on the flats
  for (const [km, off, n] of [[29, 330, 9], [35.2, 330, 8], [55.6, 330, 9], [75.4, 330, 9]]) strand('gatherers', 'gather_flats', km, off, S => gatherers(S, 0, n), { s: 5, size: 14, reach: 3200 });
  // the silversmiths, this morning in the shade of the west wall of the fort
  strand('silversmith', 'silver', 99.4, 420, S => { const r = S.r, at = [[0, 0], [2.6, .8], [5.4, -.2], [1.4, 3.4], [4.4, 3.8]]; at.forEach(([u, v], i) => { const A = S.put(u, 56 + v, i === 3 ? 'oldman' : 'man', i % 2 ? 'crouch' : 'sit', { yaw: S.yawSea + (r() - .5) * 1.6 }); if (i === 1) S.star = A; const p = S.loc(u + .1, 56 + v - .75); S.B.box(.5, .32, .36, '#7d5a3a', { at: [p[0], p[1] + .16, p[2]] }); S.B.box(.3, .015, .2, '#d6dade', { at: [p[0], p[1] + .33, p[2]] }); }); S.put(-1.8, 56 + 1, 'man', 'stand2', { yaw: S.yawSea + PI }); S.put(7.4, 56 + 1.6, 'woman', 'hips', { yaw: S.yawSea + 2.4, look: wrapped(r) }); }, { s: 56, size: 7, reach: 2600 });
  // the villages and the seafront wake up
  const quiet = S => { S.folk(-80, 80, 6, 20, some(12)); kidsAt(S, 6, some(5)); waver(S.put(0, 8, 'girl', 'idle'), 'wave2', 1500); waver(S.put(1.6, 8.4, 'boy', 'idle'), 'wave', 1500); S.track([[-90, 11], [90, 11]]); };
  strand('beach_morning', 'beach_matemo', 17.8, 560, quiet, { s: 12, reach: 3200 }); strand('beach_morning', 'beach_quirimba', 78.2, 640, quiet, { s: 12, reach: 3200 }); strand('beach_morning', 'beach_ibo', 98.5, 300, quiet, { s: 12, reach: 3200 });
  // sails: the boats of these islands. Few have a motor
  fleet('dhow', 'fleet_ibo', 90.6, 330, IN, some(7));
  const lone = [[8.4, 420], [13.4, 420], [19.4, 330], [23, 420], [26.6, 330], [39.4, 330], [43.6, 420], [59.4, 330], [63.6, 330], [68.2, 330], [71.6, 420], [74.4, 330], [77.4, 330], [85.2, 330], [88.8, 420], [92.6, 330], [101, 420]];
  lone.forEach(([km, off], i) => sail(km, off, { title: km < 33 ? 'dhow_matemo' : km < 80 ? 'dhow_quirimba' : 'dhow_ibo', at: (i * 1.7) % 6, c: W3[i % 5], rx: 80 + (i % 3) * 25, rz: 40 }));
  for (const [km, off] of [[84, 200], [89.6, 330]]) { const p = by(km, off); paddlers('canoes', p, ahead(p), some(2), 'kayak'); }
  motor('skiboat', 'passing_boat', 'boat_islands', 10.2, 420, 4, { at: 1, kind: 0, c: ['#cfcabd', '#8f4a3c'], rx: 160, rz: 80 }); motor('skiboat', 'passing_boat', 'boat_islands', 87.4, 420, 3, { at: 2.4, kind: 1, rx: 120, rz: 60 });
}
