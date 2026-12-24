// Who is on the beaches and the water this morning. Places: kilometres along the line of flight, metres to the right of it (- left), or world metres {x, z}.
// The second word of each is the key of its title in en.js and pt.js.
export function people({ strand, sail, motor, surfSpot, some, kidsAt, swimmers, waver, W3 }) {
  const { sin } = Math;
  // Ponta do Ouro on the twenty-fourth: families, children, and the wave that runs round the point into the bay
  const full = S => { for (let i = 0; i < some(5); i++) S.family(-62 + i * 25 + S.r() * 3, 20 + S.r() * 5, 2 + (S.r() * 2 | 0), 1 + (S.r() * 2 | 0)); kidsAt(S, 0, some(6)); swimmers(S, [[-60, -14], [60, -16]], some(5)); S.folk(-90, 90, 7, 26, some(12)); waver(S.put(4, 8, 'boy', 'idle'), 'wave2', 1500); waver(S.put(5.4, 8.6, 'girl', 'idle'), 'wave', 1500); S.track([[-90, 12], [90, 12]]); };
  strand('beach_morning', 'beach_ponta', 173.6, 1000, full, { s: 14, reach: 3200 }); strand('beach_morning', 'beach_ponta', 174.2, 900, full, { s: 14, reach: 3200 }); strand('beach_morning', 'beach_malongane', 169.4, 590, full, { s: 14, reach: 3200 });
  surfSpot('surf_ponta', { x: 1560, z: 38820 }, [-.62, .78], [.030, .15, .14], 1.6, some(7));
  strand('beach_morning', 'turtle_patrol', 103.8, 590, S => { const w = S.walk([[-60, 22], [60, 22]], 'woman', 'walk', 1.1, { from: .5 }); S.star = w; S.walk([[-60, 22], [60, 22]], 'man', 'walk', 1.1, { from: .5, off: .9 }); S.track([[-60, 24], [60, 24]]); }, { s: 20 });
  strand('beach_morning', 'anglers', 144, 590, S => { S.anglers(0, 4); }, { s: 8, size: 10 });
  strand('beach_morning', 'milibangalala_walk', 130.6, 560, S => { const w = S.walk([[-90, 12], [90, 12]], 'woman', 'walk', 1.2, { from: .5 }); S.star = w; S.walk([[-90, 12], [90, 12]], 'man', 'walk', 1.2, { from: .5, off: .8 }); S.family(14, 24, 3, 2); S.track([[-90, 14], [90, 14]]); }, { s: 14 });
  // the bay side: fishing under sail
  sail(79.6, 330, { title: 'dhow_machangulo', at: 1.2, c: W3[0], rx: 90, rz: 50 }); sail(83.4, 420, { title: 'dhow_santa_maria', at: .4, c: W3[2], rx: 120, rz: 60 }); sail(84.2, 520, { title: 'dhow_santa_maria', at: .8, c: W3[3], rx: 120, rz: 60 }); sail(86.6, 330, { title: 'dhow_santa_maria', at: 2.4, c: W3[1], rx: 90, rz: 40 });
  // the boat that goes out with the dolphin researchers, waiting at a distance, and the divers
  motor('rib', 'dive_boat', 'dolphin_boat', 171.5, 430, 1.1, { rx: 60, rz: 40, at: 2, c: ['#d8a02c'], call: 'dolphin_boat' }); motor('rib', 'dive_boat', 'boat_reef', 162.6, 300, 1.1, { rx: 88, rz: 80, at: 3.4, c: ['#3f7fa8'], call: 'boat_reef' });
  motor('skiboat', 'passing_boat', 'fishing_ocean', 118.6, 300, 8, { at: 2, kind: 1, rx: 340, rz: 90 }); motor('skiboat', 'passing_boat', 'fishing_ocean', 149.6, 280, 7, { at: 1, kind: 0, rx: 300, rz: 90 }); motor('skiboat', 'passing_boat', 'fishing_bay', 76, 420, 2.6, { at: 1, kind: 0, c: ['#cfcabd', '#8f4a3c'], rx: 160, rz: 80 });
}
