// Who is on the beaches and the water between Vilankulo and the Bazaruto islands. Places: kilometres along the line of flight, metres to the right of it (- left).
// The second word of each is the key of its title in en.js and pt.js.
export function people({ strand, rideOut, sail, motor, paddlers, kites, by, some, kidsAt, swimmers, waver, W3 }) {
  const { sin, cos } = Math, ahead = p => [-sin(p.h), -cos(p.h)];
  // the town beach at low water: the dhows' people, children, somebody selling, somebody swimming
  strand('beach_morning', 'town', 10.35, 1105, S => {
    for (let i = 0; i < some(3); i++) S.family(-30 + i * 26 + S.r() * 3, 28 + S.r() * 4, 2 + (S.r() * 2 | 0), 1 + (S.r() * 2 | 0)); kidsAt(S, -4, some(5)); kidsAt(S, 34, some(4)); const w = S.walk([[-90, 12], [90, 13]], 'woman', 'walk', 1.2, { from: .45 }); S.star = w; S.dog = S.dogWith(S.walk([[-110, 20], [100, 18]], 'man', 'walk', 1.3, { from: .6 }));
    waver(S.put(4, 18, 'boy', 'idle'), 'wave2', 1500); waver(S.put(5.4, 18.6, 'girl', 'idle'), 'wave', 1500); S.folk(-80, 90, 7, 24, some(12)); S.track([[-90, 16], [90, 17]]); }, { s: 18, reach: 3200, sea: -1 });
  strand('beach_morning', 'benguerra', 139.3, 832, S => { S.family(0, 24, 2, 1); S.family(-19, 23, 2, 2); const w = S.walk([[-120, 10], [100, 9]], 'woman', 'walk', 1.25, { from: .5 }); S.star = w; S.walk([[-120, 10], [100, 9]], 'man', 'walk', 1.25, { from: .5, off: .8 }); kidsAt(S, 6, some(4)); S.folk(-50, 50, 6, 20, some(5)); waver(S.put(4, 14, 'girl', 'idle'), 'wave2', 1000); swimmers(S, [[-50, -28], [50, -30]], some(3)); }, { s: 16 });
  strand('beach_morning', 'dunewalk', 101, 662, S => { const w = S.walk([[-120, 12], [130, 11]], 'woman', 'walk', 1.25, { from: .5 }); S.star = w; S.walk([[-120, 12], [130, 11]], 'man', 'walk', 1.25, { from: .5, off: .8 }); S.walk([[-120, 12], [130, 11]], 'man', 'walk', 1.25, { from: .48, off: -.6 }); S.folk(-40, 40, 8, 20, some(4)); S.track([[-120, 14], [130, 13]]); }, { s: 14 });
  strand('beach_morning', 'anglers', 113.6, 592, S => { S.anglers(0, 4); }, { s: 8, size: 10 });
  rideOut('ride_benguerra', 137.1, 860);
  // the dhows: fishing in the bay, two by two where they work a net together, and taking people to the islands
  const R = { rx: 150, rz: 60 };
  sail(9.6, 420, { title: 'dhow_vilankulo', at: 1.2, c: W3[0] }); sail(9.75, 520, { title: 'dhow_vilankulo', at: 1.5, c: W3[1] }); sail(12.4, 420, { title: 'dhow_islands', at: .4, c: W3[2], ...R }); sail(26, 330, { at: 2.2, c: W3[3], rx: 120, rz: 50 });
  sail(35.6, 380, { at: 3.4, c: W3[4], ...R }); sail(47.8, 640, { at: .8, c: W3[1] }); sail(48, 720, { at: 1.1, c: W3[0] }); sail(55.6, 420, { at: 2, c: W3[3] }); sail(66.4, 640, { title: 'dhow_santa', at: 2.4, c: W3[2] }); sail(74.6, 460, { at: 1, c: W3[4] }); sail(74.75, 540, { at: 1.3, c: W3[1] });
  sail(149.4, 420, { title: 'dhow_islands', at: .6, c: W3[0] }); sail(167.6, 260, { title: 'dhow_home', at: 1.8, c: W3[3] }); sail(167.75, 340, { title: 'dhow_home', at: 2.1, c: W3[4] }); sail(171.4, 300, { title: 'dhow_vilankulo', at: 2.9, c: W3[1] });
  motor('rib', 'dive_boat', 'boat_leaving', 11.6, 330, 11, { at: .6, c: ['#c9622c'], rx: 260 }); motor('rib', 'dive_boat', 'boat_reef', 125.4, 560, 1.1, { rx: 88, rz: 80, at: 3.4, c: ['#d8a02c'], call: 'boat_reef' }); motor('rib', 'dive_boat', 'boat_twomile', 128.8, 420, 9.5, { at: 2.2, c: ['#2f5f86'], rx: 300 }); motor('rib', 'dive_boat', 'boat_santa', 63, 560, 10, { at: 1.4, c: ['#2f7f78'], dir: -1 }); motor('rib', 'dive_boat', 'boat_back', 146.6, 520, 11, { at: 3, c: ['#3a3f45'] });
  motor('skiboat', 'passing_boat', 'fishing_ocean', 120.9, 420, 8, { at: 2, kind: 1, call: 'gulls' }); motor('skiboat', 'passing_boat', 'fishing_bay', 77.6, 420, 8, { at: .4, kind: 0, c: ['#cfcabd', '#8f4a3c'], call: 'gulls' });
  { const a = by(23.9, 330), b = by(143.4, 460); paddlers('kayaks', a, ahead(a), some(4), 'kayak'); paddlers('paddlers', b, ahead(b), 3, 'sup'); }
  { const a = by(43.4, 420), b = by(22.4, 330); kites('kites_benguerra', a, ahead(a), some(5), 'kite_surfer'); kites('kites_magaruque', b, ahead(b), some(3), 'kite_surfer'); }
}
