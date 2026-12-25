// Who is on the beaches and the water this morning. Places: kilometres along the line of flight, metres to the right of it (- left), or world metres {x, z}.
// The second word of each is the key of its title in en.js and pt.js.
import { gatherers } from '../../js/scenery/gatherers.js';
export function people({ strand, sail, fleet, motor, paddlers, kites, by, some, kidsAt, swimmers, waver, W3 }) {
  const { sin, cos } = Math, ahead = p => [-sin(p.h), -cos(p.h)], IN = -Math.PI / 2; // IN: towards the land on the right
  // the lagoon of Murrebue: kites, near on the way south, and again from the land on the way home
  for (const [km, off, n, t] of [[66.2, 330, 5, 'kites_north'], [70.6, 380, 7, 'kites_murrebue'], [72.4, 340, 9, 'kites_murrebue'], [76.8, 400, 6, 'kites_south']]) { const a = by(km, off); kites(t, a, ahead(a), some(n), 'kite_surfer'); }
  // low water: women on the flats
  for (const [km, off, n] of [[51.8, 330, 9], [62.2, 330, 10], [63.2, 330, 8], [69.6, 320, 10], [75, 380, 10], [81.2, 350, 8]]) strand('gatherers', 'gather_flats', km, off, S => gatherers(S, 0, n), { s: 5, size: 14, reach: 3200 });
  const full = S => { for (let i = 0; i < some(5); i++) S.family(-60 + i * 26 + S.r() * 3, 18 + S.r() * 4, 2 + (S.r() * 2 | 0), 1 + (S.r() * 2 | 0)); kidsAt(S, 0, some(7)); swimmers(S, [[-50, -14], [50, -16]], some(5)); S.folk(-80, 80, 7, 24, some(12)); waver(S.put(4, 8, 'boy', 'idle'), 'wave2', 1500); waver(S.put(5.4, 8.6, 'girl', 'idle'), 'wave', 1500); S.track([[-90, 12], [90, 12]]); };
  const quiet = S => { S.folk(-80, 80, 6, 20, some(12)); kidsAt(S, 6, some(5)); waver(S.put(0, 8, 'girl', 'idle'), 'wave2', 1500); S.track([[-90, 11], [90, 11]]); };
  strand('beach_morning', 'beach_wimbe', 52.8, 790, full, { s: 14, reach: 3200 }); strand('beach_morning', 'beach_wimbe', 52.1, 590, full, { s: 14, reach: 3200 }); strand('beach_morning', 'beach_murrebue', 71.4, 650, quiet, { s: 12, reach: 3200 });
  // the boats of Paquitequete go out, and single sails everywhere
  fleet('dhow', 'fleet_paquitequete', 43.4, 400, Math.PI, some(8));
  const lone = [[6, 420], [9.2, 420], [11, 330], [14.6, 420], [19.4, -330], [23, 420], [26, 420], [34.4, 420], [36.6, 420], [40, 330], [41.4, 380], [45.6, 330], [49.6, 330], [53.2, 330], [56, 330], [61, 330], [64.8, 330], [68, 330], [79, 330]];
  lone.forEach(([km, off], i) => sail(km, off, { title: km < 41 ? 'dhow_bay' : km < 60 ? 'dhow_wimbe' : 'dhow_reef', at: (i * 1.7) % 6, c: W3[i % 5], rx: 90 + (i % 3) * 30, rz: 45 }));
  motor('skiboat', 'passing_boat', 'boat_bay', 37.4, 420, 4, { at: 1, kind: 0, c: ['#cfcabd', '#8f4a3c'], rx: 160, rz: 80 }); motor('skiboat', 'passing_boat', 'boat_wimbe', 53.8, 330, 3, { at: 2.4, kind: 1, rx: 160, rz: 70 });
}
