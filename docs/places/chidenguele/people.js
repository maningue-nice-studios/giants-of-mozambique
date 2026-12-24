// Who is on the beach of Xai-Xai, at Chongoene and on the shore of Nhambavale. Places: kilometres along the line of flight, metres to the right of it (- left).
// The second word of each is the key of its title in en.js and pt.js.
import { gatherers } from '../../js/scenery/gatherers.js';
export function people({ strand, motor, by, some, kidsAt, swimmers, waver, paddlers, W3 }) {
  const { sin, cos } = Math, ahead = p => [-sin(p.h), -cos(p.h)];
  // low tide on the reef: women and children looking for shellfish at the edge of the pools
  strand('shell_gatherers', 'shells_xaixai', 128.0, 590, S => gatherers(S, 0, 9), { s: 4, size: 12, reach: 3200 });
  strand('shell_gatherers', 'shells_chongoene', 125.4, 590, S => gatherers(S, 0, 6), { s: 4, size: 12, reach: 3200 });
  strand('beach_morning', 'beach_xaixai', 129.0, 590, S => { for (let i = 0; i < some(4); i++) S.family(-44 + i * 25 + S.r() * 3, 21 + S.r() * 4, 2 + (S.r() * 2 | 0), 1 + (S.r() * 2 | 0)); kidsAt(S, 0, some(6)); swimmers(S, [[-60, -14], [60, -16]], some(4)); S.folk(-80, 80, 8, 24, some(9)); waver(S.put(4, 8, 'boy', 'idle'), 'wave2', 1500); S.track([[-90, 12], [90, 12]]); }, { s: 14, reach: 3200 });
  strand('beach_morning', 'anglers', 97.4, 590, S => { S.anglers(0, 4); }, { s: 8, size: 10 });
  strand('beach_morning', 'dune_walk', 101, 590, S => { const w = S.walk([[-90, 12], [90, 12]], 'woman', 'walk', 1.2, { from: .5 }); S.star = w; S.walk([[-90, 12], [90, 12]], 'man', 'walk', 1.2, { from: .5, off: .8 }); S.family(12, 24, 3, 2); S.track([[-90, 14], [90, 14]]); }, { s: 14 });
  const row = (km, off, at, kind, c) => motor('skiboat', 'passing_boat', 'fishing_lake', km, off, 3, { at, kind, c, rx: 120, rz: 60 });
  row(21.6, 1700, .4, 0, ['#cfcabd', '#8f4a3c']); row(65.8, 1200, 1.6, 1, [W3[2][0], W3[1][0]]); motor('skiboat', 'passing_boat', 'fishing_river', 162.4, 2100, 2.4, { at: 2.4, kind: 0, rx: 60, rz: 200, c: ['#d3b25a', '#3d5f74'] });
  motor('skiboat', 'passing_boat', 'fishing_ocean', 109, 300, 8, { at: 2, kind: 1, rx: 340, rz: 90 }); motor('skiboat', 'passing_boat', 'fishing_ocean', 131.8, 280, 7, { at: 1, kind: 0, rx: 300, rz: 90 });
}
