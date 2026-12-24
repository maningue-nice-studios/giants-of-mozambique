// Who is on the beaches and the water this afternoon. Places: kilometres along the line of flight, metres to the right of it (- left), or world metres {x, z}.
// The second word of each is the key of its title in en.js and pt.js.
import { gatherers } from '../../js/scenery/gatherers.js';
import { tufo } from '../../js/scenery/tufo.js';
export function people({ strand, sail, motor, paddlers, by, some, kidsAt, swimmers, waver, W3 }) {
  const { sin, cos } = Math, ahead = p => [-sin(p.h), -cos(p.h)];
  // tufo on the beaches of the Ilha: a big group on the white sand before the fort, another by the pier of the stone town, a third at the end of the island
  strand('tufo', 'tufo_ilha', 128.25, 830, S => tufo(S, 0, 7, 18, 0), { size: 13, s: 10, reach: 3200 }); strand('tufo', 'tufo_stone', 136.6, 640, S => tufo(S, 0, 7, 15, 1), { size: 13, s: 10, reach: 3200 }); strand('tufo', 'tufo_ilha', 143.9, 760, S => tufo(S, 0, 7, 16, 2), { size: 13, s: 10, reach: 3200 });
  // low water: women on the flats
  for (const [km, off, n] of [[53.2, 700, 9], [97.4, 900, 8], [130.2, 700, 9]]) strand('gatherers', 'gather_flats', km, off, S => gatherers(S, 0, n), { s: 5, size: 14, reach: 3200 });
  // the beaches of the town of Nacala, and the boys of the Ilha
  const full = S => { for (let i = 0; i < some(4); i++) S.family(-50 + i * 26 + S.r() * 3, 18 + S.r() * 4, 2 + (S.r() * 2 | 0), 1 + (S.r() * 2 | 0)); kidsAt(S, 0, some(6)); swimmers(S, [[-50, -14], [50, -16]], some(4)); S.folk(-70, 70, 7, 22, some(9)); waver(S.put(4, 8, 'boy', 'idle'), 'wave2', 1500); waver(S.put(5.4, 8.6, 'girl', 'idle'), 'wave', 1500); S.track([[-80, 12], [80, 12]]); };
  strand('beach_morning', 'beach_veloso', 27.4, 640, full, { s: 14, reach: 3200 }); strand('beach_morning', 'beach_relanzapo', 32.6, 600, full, { s: 14, reach: 3200 }); strand('beach_morning', 'beach_ilha', 128.2, 700, full, { s: 14, reach: 3200 });
  // sails, everywhere: the boats of this coast. Few have a motor
  const fleet = [[24.4, 420], [31.6, 330], [48.6, 480], [59.6, 420], [61.2, 360], [88.6, 520], [90.6, 700], [91.8, 460], [97.6, 520], [120.2, 420], [125.6, 300], [128.4, 330], [130.4, 360], [131.8, 420], [134.4, 300], [136.4, 330], [138.4, 420], [141.6, 330], [143.4, 300], [146.6, 330]];
  fleet.forEach(([km, off], i) => sail(km, off, { title: km < 40 ? 'dhow_nacala' : km < 100 ? 'dhow_crusse' : 'dhow_ilha', at: (i * 1.7) % 6, c: W3[i % 5], rx: 90 + (i % 3) * 30, rz: 45 }));
  for (const [km, off] of [[33.4, 420], [92.4, 520], [133.6, 330], [144.8, 420]]) { const p = by(km, off); paddlers('canoes', p, ahead(p), some(2), 'kayak'); }
  motor('skiboat', 'passing_boat', 'boat_harbour', 17.6, 420, 4, { at: 1, kind: 0, c: ['#cfcabd', '#8f4a3c'], rx: 160, rz: 80 }); motor('skiboat', 'passing_boat', 'boat_ilha', 127.2, 420, 3, { at: 2.4, kind: 1, rx: 160, rz: 70 });
}
