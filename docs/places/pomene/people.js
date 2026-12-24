// Who is on the beaches and the water between Morrungulo and Pomene. Places: kilometres along the line of flight, metres to the right of it (- left).
// The second word of each is the key of its title in en.js and pt.js.
export function people({ strand, motor, paddlers, by, some, kidsAt, swimmers, waver, W3 }) {
  const { sin, cos } = Math, ahead = p => [-sin(p.h), -cos(p.h)];
  strand('beach_morning', 'swim_morrungulo', 31.2, 235, S => {
    for (let i = 0; i < some(4); i++) S.family(-30 + i * 20 + S.r() * 3, 20 + S.r() * 4, 2 + (S.r() * 2 | 0), 1 + (S.r() * 2 | 0)); kidsAt(S, -4, some(5)); kidsAt(S, 26, some(3)); const w = S.walk([[-90, 9], [90, 9]], 'woman', 'walk', 1.2, { from: .45 }); S.star = w; S.walk([[-90, 9], [90, 9]], 'man', 'walk', 1.2, { from: .45, off: .8 });
    waver(S.put(4, 12, 'boy', 'idle'), 'wave2', 1200); waver(S.put(5.4, 12.6, 'girl', 'idle'), 'wave', 1200); S.folk(-60, 70, 8, 22, some(8)); swimmers(S, [[-40, -26], [50, -28]], some(4)); S.track([[-90, 12], [90, 12]]); }, { s: 16 });
  strand('beach_morning', 'anglers_morrungulo', 28.2, 240, S => { S.anglers(0, 4); }, { s: 8, size: 10 });
  strand('beach_morning', 'spit_walk', 90.4, 590, S => { const w = S.walk([[-90, 12], [90, 12]], 'woman', 'walk', 1.2, { from: .5 }); S.star = w; S.walk([[-90, 12], [90, 12]], 'man', 'walk', 1.2, { from: .5, off: .8 }); S.family(10, 24, 3, 2); kidsAt(S, 14, some(3)); S.track([[-90, 14], [90, 14]]); }, { s: 16 });
  strand('beach_morning', 'anglers_pomene', 98.6, 590, S => { S.anglers(0, 3); }, { s: 8, size: 10 });
  { const a = by(71.8, 640); paddlers('kayaks', a, ahead(a), some(4), 'kayak'); }
  motor('rib', 'dive_boat', 'boat_reef', 33.4, 520, 1.1, { rx: 88, rz: 80, at: 3.4, c: ['#d8a02c'], call: 'boat_reef' }); motor('rib', 'dive_boat', 'boat_leaving', 36.6, 560, 10, { at: 2.2, c: ['#2f5f86'] });
  motor('skiboat', 'passing_boat', 'fishing_morrungulo', 24.2, 620, 8, { at: 2, kind: 1, rx: 340, rz: 90 }); motor('skiboat', 'passing_boat', 'fishing_pomene', 89.2, 300, 8, { at: .4, kind: 0, c: ['#cfcabd', '#8f4a3c'], rx: 340, rz: 90 }); motor('skiboat', 'passing_boat', 'fishing_pomene', 110.8, 300, 8, { at: 1, kind: 1, c: [W3[2][0], W3[1][0]], rx: 340, rz: 90 });
}
