// Who is on the beaches and the water of Maputo Bay. Places: kilometres along the line of flight, metres to the right of it (- left).
// The second word of each is the key of its title in en.js and pt.js.
export function people({ strand, sail, motor, some, kidsAt, swimmers, waver, W3 }) {
  const land = { sea: -1 }; // land lies to the right all the way
  // Costa do Sol and the beach along the Marginal, early: walkers, joggers, families who came to have the shade first
  strand('beach_morning', 'marginal', 14.2, 580, S => {
    for (let i = 0; i < some(4); i++) S.family(-46 + i * 27 + S.r() * 3, 16 + S.r() * 4, 2 + (S.r() * 2 | 0), 1 + (S.r() * 2 | 0)); kidsAt(S, -4, some(5)); kidsAt(S, 38, some(4)); const w = S.walk([[-90, 8], [90, 9]], 'woman', 'walk', 1.2, { from: .45 }); S.star = w; S.walk([[-110, 11], [100, 10]], 'man', 'jog', 2.6, { from: .6 });
    waver(S.put(4, 10, 'boy', 'idle'), 'wave2', 1500); waver(S.put(5.4, 10.6, 'girl', 'idle'), 'wave', 1500); S.folk(-90, 90, 6, 18, some(14)); swimmers(S, [[-40, -24], [46, -26]], some(4)); S.track([[-90, 12], [90, 13]]); }, { s: 18, reach: 3200, ...land });
  strand('beach_morning', 'polana', 16.4, 640, S => { const w = S.walk([[-120, 8], [110, 8]], 'man', 'jog', 2.6, { from: .5 }); S.star = w; S.walk([[-120, 11], [110, 10]], 'woman', 'walk', 1.25, { from: .4 }); S.cricket(-14, 14); S.folk(-60, 70, 6, 15, some(8)); }, { s: 14, ...land });
  strand('beach_morning', 'katembe', 40.7, 530, S => { S.family(0, 15, 2, 2); kidsAt(S, 14, some(5)); const w = S.walk([[-90, 8], [90, 8]], 'woman', 'walk', 1.2, { from: .5 }); S.star = w; S.folk(-50, 60, 6, 16, some(8)); waver(S.put(-6, 9, 'girl', 'idle'), 'wave2', 1200); }, { s: 14, ...land });
  strand('beach_morning', 'lighthouse_walk', 163.9, 960, S => { const w = S.walk([[-120, 10], [130, 10]], 'woman', 'walk', 1.25, { from: .5 }); S.star = w; S.walk([[-120, 10], [130, 10]], 'man', 'walk', 1.25, { from: .5, off: .8 }); S.track([[-120, 12], [130, 12]]); }, { s: 14, ...land });
  strand('beach_morning', 'anglers', 170.1, 610, S => { S.anglers(0, 4); }, { s: 8, size: 10, ...land });
  // the sails of the bay: fishing alone or two by two, and on the way to the island
  const R = { rx: 150, rz: 60 };
  sail(11.2, 520, { title: 'dhow_costa', at: 1.2, c: W3[0] }); sail(11.35, 610, { title: 'dhow_costa', at: 1.5, c: W3[1] }); sail(18.8, 330, { title: 'dhow_maputo', at: .4, c: W3[2], rx: 90, rz: 40 }); sail(37.1, 330, { at: 2.2, c: W3[3], rx: 80, rz: 40 }); sail(48.7, 330, { at: 3.4, c: W3[4], rx: 110, rz: 50 }); sail(54.1, 380, { title: 'dhow_river', at: .8, c: W3[1], rx: 90, rz: 40 }); sail(61.9, 350, { at: 1.1, c: W3[0], rx: 90, rz: 40 });
  sail(117.7, 460, { at: 2, c: W3[3], ...R }); sail(124.1, 520, { title: 'dhow_machangulo', at: 2.4, c: W3[2] }); sail(124.3, 610, { title: 'dhow_machangulo', at: 2.7, c: W3[4] }); sail(132.3, 440, { title: 'dhow_island', at: 1, c: W3[1], ...R }); sail(140.3, 420, { title: 'dhow_island', at: .6, c: W3[0], rx: 110, rz: 50 }); sail(144.7, 480, { title: 'dhow_island', at: 1.8, c: W3[3], rx: 110, rz: 50 });
  motor('skiboat', 'passing_boat', 'fishing_bay', 39.7, 330, 8, { at: .4, kind: 0, c: ['#cfcabd', '#8f4a3c'], call: 'gulls' }); motor('skiboat', 'passing_boat', 'fishing_ocean', 161.7, 420, 8, { at: 2, kind: 1, call: 'gulls' }); motor('rib', 'passing_boat', 'boat_island', 135.3, 420, 11, { at: .6, c: ['#2f5f86'], rx: 280 }); motor('rib', 'passing_boat', 'boat_back', 149.3, 420, 10, { at: 1.4, c: ['#c9622c'], dir: -1 });
}
