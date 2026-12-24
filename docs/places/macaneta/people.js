// Who is on the lakes, the beach and the river this afternoon. Places: kilometres along the line of flight, metres to the right of it (- left).
// The second word of each is the key of its title in en.js and pt.js.
export function people({ strand, sail, motor, paddlers, kites, by, some, kidsAt, swimmers, waver, W3 }) {
  const { sin, cos } = Math, ahead = p => [-sin(p.h), -cos(p.h)];
  const kite = (x, z, n, title, km) => kites(title, { x, z }, ahead(by(km, 0)), some(n), 'kite_surfer'); kite(13250, -9500, 5, 'kites_phati', 56); kite(21900, -14300, 3, 'kites_lake', 66); // on the two big lakes, in world metres
  { const a = by(50.6, 0); paddlers('kayaks', { x: 9700, z: -6900 }, ahead(a), some(4), 'kayak'); }
  const full = S => { for (let i = 0; i < some(5); i++) S.family(-62 + i * 25 + S.r() * 3, 20 + S.r() * 5, 2 + (S.r() * 2 | 0), 1 + (S.r() * 2 | 0)); kidsAt(S, 0, some(6)); kidsAt(S, 34, some(3)); swimmers(S, [[-60, -14], [60, -16]], some(5)); S.folk(-90, 90, 7, 26, some(12)); waver(S.put(4, 8, 'boy', 'idle'), 'wave2', 1500); waver(S.put(5.4, 8.6, 'girl', 'idle'), 'wave', 1500); S.track([[-90, 12], [90, 12]]); };
  strand('beach_morning', 'beach_macaneta', 151.4, 600, full, { s: 14, reach: 3200 }); strand('beach_morning', 'beach_macaneta', 152.2, 600, full, { s: 14, reach: 3200 });
  strand('beach_morning', 'anglers', 109.4, 590, S => { S.anglers(0, 4); }, { s: 8, size: 10 });
  strand('beach_morning', 'long_walk', 126, 590, S => { const w = S.walk([[-90, 12], [90, 12]], 'woman', 'walk', 1.2, { from: .5 }); S.star = w; S.walk([[-90, 12], [90, 12]], 'man', 'walk', 1.2, { from: .5, off: .8 }); S.family(14, 24, 3, 2); S.track([[-90, 14], [90, 14]]); }, { s: 14 });
  const row = (title, km, off, at, kind, c, o) => motor('skiboat', 'passing_boat', title, km, off, 2.6, { at, kind, c, rx: 70, rz: 200, ...o });
  row('fishing_river', 11.4, 900, .4, 0, ['#cfcabd', '#8f4a3c'], { rx: 40, rz: 120 }); row('fishing_river', 176.6, 230, 1.6, 1, [W3[2][0], W3[1][0]], { rx: 60, rz: 220 }); row('crossing', 188.4, 700, 2.2, 0, ['#d3b25a', '#3d5f74'], { rx: 60, rz: 110 }); row('fishing_river', 197.8, 560, 1, 0, [W3[0][0], W3[3][0]], { rx: 40, rz: 110 });
  row('fishing_bay', 168.8, 420, 2, 1, [W3[3][0], W3[0][0]], { rx: 160, rz: 90 }); motor('skiboat', 'passing_boat', 'fishing_ocean', 115, 300, 8, { at: 2, kind: 1, rx: 340, rz: 90 }); motor('skiboat', 'passing_boat', 'fishing_ocean', 141, 280, 7, { at: 1, kind: 0, rx: 300, rz: 90 });
}
