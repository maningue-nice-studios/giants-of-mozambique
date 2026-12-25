// Who is on the beaches and the water this morning. Places: kilometres along the line of flight, metres to the right of it (- left), or world metres {x, z}.
// The second word of each is the key of its title in en.js and pt.js.
import { gatherers } from '../../js/scenery/gatherers.js';
export function people({ strand, sail, fleet, motor, paddlers, by, some, kidsAt, swimmers, waver, W3 }) {
  const { sin, cos } = Math, ahead = p => [-sin(p.h), -cos(p.h)], IN = -Math.PI / 2; // IN: towards the land on the right
  // the middle of the morning: the dhows come home with the wind behind them
  fleet('dhows', 'fleet_conducia', 9.6, 400, 0, some(10)); fleet('dhows', 'fleet_carrusca', 26.4, 420, IN, some(9)); fleet('dhows', 'fleet_pequena', 37.3, 470, IN, some(14)); fleet('dhows', 'fleet_grande', 64.6, 420, 0, some(9));
  // low water: the sea goes out six hundred metres here, and the women go after it
  for (const [km, off, n] of [[17, 786, 9], [21.4, 766, 8], [40.7, 430, 10], [59.6, 506, 10], [63.6, 188, 8]]) strand('gatherers', 'gather_flats', km, off, S => gatherers(S, 0, n), { s: 5, size: 14, reach: 3200 });
  const full = S => { for (let i = 0; i < some(4); i++) S.family(-50 + i * 26 + S.r() * 3, 18 + S.r() * 4, 2 + (S.r() * 2 | 0), 1 + (S.r() * 2 | 0)); kidsAt(S, 0, some(6)); swimmers(S, [[-50, -14], [50, -16]], some(4)); S.folk(-70, 70, 7, 22, some(9)); waver(S.put(4, 8, 'boy', 'idle'), 'wave2', 1500); waver(S.put(5.4, 8.6, 'girl', 'idle'), 'wave', 1500); S.track([[-80, 12], [80, 12]]); };
  const quiet = S => { S.folk(-80, 80, 6, 20, some(12)); kidsAt(S, 6, some(5)); waver(S.put(0, 8, 'girl', 'idle'), 'wave2', 1500); S.track([[-90, 11], [90, 11]]); };
  strand('beach_morning', 'beach_chocas', 24.6, 780, full, { s: 14, reach: 3200 }); strand('beach_morning', 'beach_carrusca', 27.5, 610, full, { s: 14, reach: 3200 }); strand('beach_morning', 'beach_pequena', 37.7, 1030, quiet, { s: 12, reach: 3200 });
  // single sails, everywhere
  const lone = [[7.4, 420], [12.2, 420], [15.2, 330], [19, 330], [22.6, 360], [25.4, 330], [35.2, 420], [38.9, 420], [44, 330], [55.6, 380], [58, 420], [58.8, 620], [65.8, 520], [67.4, 420], [70.2, 330], [71.6, 330], [81.4, 420], [82.6, 330]];
  lone.forEach(([km, off], i) => sail(km, off, { title: km < 20 ? 'dhow_conducia' : km < 52 ? 'dhow_chocas' : 'dhow_mossuril', at: (i * 1.7) % 6, c: W3[i % 5], rx: 90 + (i % 3) * 30, rz: 45 }));
  for (const [km, off] of [[39.8, 300], [41, 330], [59.2, 420], [72, 330]]) { const p = by(km, off); paddlers('canoes', p, ahead(p), some(2), 'kayak'); }
  motor('skiboat', 'passing_boat', 'boat_chocas', 28.8, 420, 4, { at: 1, kind: 0, c: ['#cfcabd', '#8f4a3c'], rx: 160, rz: 80 }); motor('skiboat', 'passing_boat', 'boat_mossuril', 68.4, 420, 3, { at: 2.4, kind: 1, rx: 160, rz: 70 });
}
