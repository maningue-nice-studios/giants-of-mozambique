// Who is on the shores of the lagoons and on the beach of Závora. Places: kilometres along the line of flight, metres to the right of it (- left).
// The second word of each is the key of its title in en.js and pt.js.
import { orchestra } from '../../js/scenery/orchestra.js';
export function people({ strand, motor, paddlers, by, some, kidsAt, swimmers, waver, W3 }) {
  const { sin, cos } = Math, ahead = p => [-sin(p.h), -cos(p.h)], band = { size: 13, s: 24, reach: 3200, sea: 1 };
  // the timbila: a big orchestra at Quissico, a small one where the two waters meet, and one that has moved to the end of the lagoon for the sunset
  strand('timbila', 'timbila_quissico', 4.75, 350, S => { orchestra(S, 0, 17, 13, 10); }, band);
  strand('timbila', 'timbila_poelela', 60.4, 830, S => { orchestra(S, 0, 20, 8, 6); }, band);
  strand('timbila', 'timbila_evening', 162.0, 690, S => { orchestra(S, 0, 280, 10, 8); }, { ...band, s: 287 });
  const splash = (n, km, off, o) => strand('beach_morning', n, km, off, S => { kidsAt(S, -6, some(5)); kidsAt(S, 14, some(3)); S.family(4, 13, 3, 2); S.folk(-40, 44, 5, 14, some(6)); waver(S.put(4, 8, 'boy', 'idle'), 'wave2', 1500); waver(S.put(5.4, 8.6, 'girl', 'idle'), 'wave', 1500); swimmers(S, [[-30, -16], [36, -18]], some(3)); S.track([[-60, 9], [60, 9]]); }, { s: 10, reach: 3200, sea: 1, ...o });
  splash('swim_lagoon', 27.2, 640); splash('swim_poelela', 72.6, 560);
  strand('beach_morning', 'swim_zavora', 91.6, 260, S => { for (let i = 0; i < some(3); i++) S.family(-30 + i * 24 + S.r() * 3, 20 + S.r() * 4, 2 + (S.r() * 2 | 0), 1 + (S.r() * 2 | 0)); kidsAt(S, 0, some(4)); const w = S.walk([[-90, 9], [90, 9]], 'woman', 'walk', 1.2, { from: .45 }); S.star = w; S.walk([[-90, 9], [90, 9]], 'man', 'walk', 1.2, { from: .45, off: .8 }); S.folk(-60, 60, 8, 20, some(6)); S.track([[-90, 12], [90, 12]]); }, { s: 16, sea: -1 });
  strand('beach_morning', 'anglers', 113.4, 590, S => { S.anglers(0, 4); }, { s: 8, size: 10 });
  strand('beach_morning', 'long_walk', 136.6, 590, S => { const w = S.walk([[-90, 12], [90, 12]], 'woman', 'walk', 1.2, { from: .5 }); S.star = w; S.walk([[-90, 12], [90, 12]], 'man', 'walk', 1.2, { from: .5, off: .8 }); S.track([[-90, 14], [90, 14]]); }, { s: 14 });
  { const a = by(24.6, 900); paddlers('kayaks', a, ahead(a), some(3), 'kayak'); }
  const row = (km, off, at, kind, c) => motor('skiboat', 'passing_boat', 'fishing_lagoon', km, off, 3, { at, kind, c, rx: 160, rz: 70 });
  row(5.6, 1100, .4, 0, ['#cfcabd', '#8f4a3c']); row(30.4, 900, 1.6, 1, [W3[2][0], W3[1][0]]); row(59.6, 1200, 2.4, 0, ['#d3b25a', '#3d5f74']); row(160.8, 1700, 1.1, 1, [W3[0][0], W3[3][0]]);
  motor('rib', 'dive_boat', 'boat_reef', 89.2, 420, 1.1, { rx: 88, rz: 80, at: 3.4, c: ['#d8a02c'], call: 'boat_reef' }); motor('skiboat', 'passing_boat', 'fishing_ocean', 121.4, 300, 8, { at: 2, kind: 1, rx: 340, rz: 90 });
}
