// Who is on the beaches and the water of Bilene at sunrise. Places: kilometres along the line of flight, metres to the right of it (- left).
// The second word of each is the key of its title in en.js and pt.js.
export function people({ strand, motor, paddlers, by, some, kidsAt, swimmers, waver, W3 }) {
  const { sin, cos } = Math, ahead = p => [-sin(p.h), -cos(p.h)];
  // the shore of the lagoon: the first swimmers, children who could not wait
  strand('beach_morning', 'lagoon_beach', 9.3, 540, S => {
    for (let i = 0; i < some(3); i++) S.family(-34 + i * 30 + S.r() * 3, 13 + S.r() * 3, 2 + (S.r() * 2 | 0), 1 + (S.r() * 2 | 0)); kidsAt(S, -4, some(4)); const w = S.walk([[-90, 6], [90, 6]], 'woman', 'walk', 1.2, { from: .45 }); S.star = w; S.walk([[-110, 9], [100, 8]], 'man', 'jog', 2.6, { from: .6 });
    waver(S.put(4, 8, 'boy', 'idle'), 'wave2', 1500); waver(S.put(5.4, 8.6, 'girl', 'idle'), 'wave', 1500); S.folk(-70, 80, 5, 14, some(8)); swimmers(S, [[-30, -18], [36, -20]], some(4)); S.track([[-90, 9], [90, 9]]); }, { s: 10, reach: 3200, sea: 1 });
  // the ocean beach: people who came to look for tracks, and anglers
  strand('beach_morning', 'detectives', 58.0, 560, S => { const w = S.walk([[-60, 22], [60, 22]], 'woman', 'walk', 1.1, { from: .5 }); S.star = w; S.walk([[-60, 22], [60, 22]], 'man', 'walk', 1.1, { from: .5, off: .9 }); S.track([[-60, 24], [60, 24]]); }, { s: 20 });
  strand('beach_morning', 'anglers', 66.6, 560, S => { S.anglers(0, 4); }, { s: 8, size: 10 });
  strand('beach_morning', 'opening_walk', 76.9, 620, S => { const w = S.walk([[-90, 12], [90, 12]], 'woman', 'walk', 1.2, { from: .5 }); S.star = w; S.walk([[-90, 12], [90, 12]], 'man', 'walk', 1.2, { from: .5, off: .8 }); S.anglers(24, 3); S.track([[-90, 14], [90, 14]]); }, { s: 14 });
  { const a = by(5.6, 480); paddlers('kayaks', a, ahead(a), some(4), 'kayak'); }
  motor('skiboat', 'passing_boat', 'fishing_lagoon', 7.9, 760, 5, { at: .4, kind: 0, c: ['#cfcabd', '#8f4a3c'], call: 'gulls', rx: 200, rz: 90 }); motor('skiboat', 'passing_boat', 'fishing_ocean', 63.2, 300, 8, { at: 2, kind: 1, call: 'gulls', rx: 340, rz: 90 }); motor('skiboat', 'passing_boat', 'fishing_ocean', 86.8, 300, 8, { at: 1, kind: 1, c: [W3[2][0], W3[1][0]], call: 'gulls', rx: 340, rz: 90 });
}
