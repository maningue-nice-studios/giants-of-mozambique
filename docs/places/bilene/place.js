// Bilene: from the old airfield behind the town along the lagoon and past the lakes to the Limpopo, down the river to its mouth, then the whole length of the beach where the turtles nest, and home behind the dunes. Sunrise, 24 December. Its words are in en.js and pt.js.
// Where things are is given along the line of flight: [kilometre, metres to the right of the aeroplane (- left), ...], or in world metres [x east, z south]. Lagoon, dunes and beach lie to the right.
// Sources for the animals and the places: research/bilene.json. That turtles nest on this beach in these weeks is known; which of them came up this very night is invented.
export default {
  origin: [527000, 7204000],          // UTM 36S, in the lagoon of Bilene
  lat: -25.3, hours: [5.12, 6.75, 1], morning: true, // the light at take-off, at landing, and how late it changes: from a few minutes after sunrise to a quarter to seven, on a clock in Mozambique
  title: 9.2,                         // the light behind the title
  soft: true,                         // sand everywhere, no bedrock: no gullies and ledges are cut into the slopes, see js/world/bake.js
  plains: [[24000, -13500, 9500, 7500], [-14000, 1500, 9000, 6500]], // open country by the river and the western lakes: thickets, hardly a palm
  santa: 7.7, look: { out: [-1.1, -.27], home: [-1.12, -.25] }, star: 'leatherback_turtle',
  // what the notebook asks for. size: metres that count for framing. level: 1 easy .. 4 rare
  subjects: [
    ['turtle_tracks', 'shore', 20, 1], ['vervet_monkey', 'shore', .65, 3],
    ['leatherback_turtle', 'ocean', 2, 3], ['loggerhead_turtle', 'ocean', 1.3, 2], ['green_turtle', 'ocean', 1.4, 2], ['bottlenose_dolphin', 'ocean', 2.6, 1], ['humpback_dolphin', 'ocean', 2.5, 2],
    ['common_tern', 'birds', .85, 2],
    ['bilene_lagoon', 'places', 1200, 1], ['limpopo_mouth', 'places', 1000, 1], ['monte_belo', 'places', 20, 2], ['white_dunes', 'places', 900, 1], ['turtle_rocks', 'places', 260, 1],
    ['beach_morning', 'people', 12, 1],
    ['passing_boat', 'extra', 7, 1], ['santa', 'secret', 3, 3],
  ],
  dear: ['leatherback_turtle', 'turtle_tracks', 'bottlenose_dolphin', 'vervet_monkey'], // the graphics card needs longest for these: they are drawn first, behind the title
  // the map and the pilot. id: its name and her lines in en.js and pt.js; at: where the pin goes (without it, the line itself); pass: the kilometre of each pass, - when she says nothing
  places: [
    { id: 'airfield', at: [-2950, -1480], pass: [-.3, 123.6] }, { id: 'bilene', at: [-1700, 0], pass: [3.6] }, { id: 'lagoon', at: [739, 330], pass: [7.4] }, { id: 'far_lagoon', at: [5500, -3200], pass: [13] }, { id: 'fields', pass: [21] }, { id: 'floodplain', pass: [30.4] },
    { id: 'limpopo', at: [23600, -13200], pass: [37.6] }, { id: 'light', at: [23568, -10045], pass: [43.4] }, { id: 'mouth', at: [24600, -8000], pass: [48.2] }, { id: 'nests', pass: [53.6] }, { id: 'dunes', at: [6200, -600], pass: [66.4] },
    { id: 'opening', at: [-1500, 4300], pass: [76] }, { id: 'rocks', at: [-2700, 5250], pass: [79] }, { id: 'west_beach', pass: [87.6] }, { id: 'lakes', at: [-14800, 8900], pass: [103.4] },
  ],
  hers: [10, 17.4, 25.6, 33.8, 40.4, 50.2, 60.6, 71.8, 83.4, 93.4, 98.4, 112, 118], // what lies on her side, for when the photographer's own window has nothing but water: one line each in en.js and pt.js
  // the crawls of the night, see js/life/tracks.js. late: she is still on the sand
  tracks: [
    { km: 53.6, right: 560, kind: 'loggerhead_turtle' }, { km: 57.6, right: 560, kind: 'leatherback_turtle', late: true }, { km: 58.1, right: 560, kind: 'loggerhead_turtle' }, { km: 62.4, right: 560, kind: 'loggerhead_turtle' }, { km: 62.55, right: 560, kind: 'loggerhead_turtle' },
    { km: 70.6, right: 560, kind: 'leatherback_turtle' }, { km: 73.6, right: 560, kind: 'loggerhead_turtle' }, { km: 85.4, right: 560, kind: 'loggerhead_turtle' }, { km: 86.2, right: 560, kind: 'leatherback_turtle', late: true }, { km: 92.4, right: 560, kind: 'loggerhead_turtle' },
  ],
  monkeys: [[-18572, 12753, [7, 10, 14]], [-9998, 3422, [7, 10, 14], 'monkeys_lakes'], [8986, -1164, [7, 10, 13], 'monkeys_dunes']], // world metres, how many at each picture quality
  fish: {
    turtles: [{ km: 60.2, right: 320, kind: 'loggerhead_turtle', n: 2, bottom: 5 }, { km: 65.2, right: 330, kind: 'leatherback_turtle', bottom: 5 }, { km: 78.7, right: 320, kind: 'green_turtle', n: 3, bottom: 3.6 }, { km: 80.6, right: 330, kind: 'green_turtle', n: 2, bottom: 3.6 }, { km: 82.6, right: 320, kind: 'loggerhead_turtle', bottom: 5 }, { km: 90.2, right: 330, kind: 'leatherback_turtle', bottom: 5 }],
    dolphins: [{ km: 55.8, right: 330, n: 16 }, { km: 71.8, right: 330, n: 24 }, { km: 88.6, right: 330, n: 18 }],
    surf: [{ km: 51.6, right: 510, out: 90, bottom: 2.6 }, { km: 68, right: 510, out: 90, bottom: 2.6 }, { km: 94, right: 510, out: 90, bottom: 2.6 }],
  },
  birds: {
    tern: 'common_tern',
    plunges: [[8.6, 560, 12], [48.6, 420, 18], [64, 320, 16], [76.6, 330, 18], [84.2, 320, 14], [92.8, 320, 14]],
    plovers: [], pelicans: [], flamingos: [],
    passing: { common_tern: [[14.8, 80, 44, 7], [50.4, 85, 40, 9], [74.8, 85, 40, 8]] }, // [km, metres right, metres below us, number]
    gulls: [[6, 420, 10], [47.6, 420, 14], [54.4, 330, 10], [77.6, 420, 14], [91.6, 330, 10]], // where they always hang about
  },
};
