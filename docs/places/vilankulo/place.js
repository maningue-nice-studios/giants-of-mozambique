// The Vilankulo flight: the bay behind the Bazaruto islands, Santa Carolina, the lighthouse and the great dunes, on the morning of 24 December at low tide. Its words are in en.js and pt.js.
// Where things are is given along the line of flight: [kilometre, metres to the right of the aeroplane (- left), ...]. The line goes north through the bay, inside the islands, and comes home along their ocean side.
// Sources for the animals and the places: research/vilankulo.json. No crocodiles in this game: they do live in the lakes on the islands, but nobody should learn to look for one from a beach.
export default {
  origin: [750000, 7590000],          // UTM 36S, in the bay off Vilankulo
  lat: -22, hours: [9.1, 11.7, 1], morning: true, // the light at take-off, at landing, and how late it changes: from mid-morning to just before noon, on a clock in Mozambique
  title: 8.9,                         // the light behind the title
  soft: true,                         // dunes and sand, no bedrock: no gullies and ledges are cut into the slopes, see js/world/bake.js
  santa: 143.2, look: { out: [-1.05, -.33], home: [-1.15, -.25] }, star: 'dugong',
  // what the notebook asks for. size: metres that count for framing. level: 1 easy .. 4 rare
  subjects: [
    ['dugong', 'ocean', 2.7, 3], ['green_turtle', 'ocean', 1.4, 2], ['bottlenose_dolphin', 'ocean', 2.6, 1], ['humpback_dolphin', 'ocean', 2.5, 3], ['manta_ray', 'ocean', 4.5, 2],
    ['beach_horse', 'shore', 2.3, 2],
    ['greater_flamingo', 'birds', 1.5, 1], ['crab_plover', 'birds', .77, 3], ['greater_crested_tern', 'birds', 1.1, 2], ['pink_backed_pelican', 'birds', 2.4, 4],
    ['vilankulo_beach', 'places', 300, 1], ['sandbanks', 'places', 700, 1], ['magaruque', 'places', 900, 1], ['santa_carolina', 'places', 260, 2], ['bazaruto_light', 'places', 32, 2], ['bazaruto_dunes', 'places', 700, 1], ['two_mile_reef', 'places', 600, 2],
    ['dhow', 'people', 11, 1], ['beach_morning', 'people', 12, 1], ['kite_surfer', 'people', 14, 2], ['dive_boat', 'people', 8, 1],
    ['passing_boat', 'extra', 7, 1], ['santa', 'secret', 3, 3],
  ],
  dear: ['dugong', 'manta_ray', 'bottlenose_dolphin', 'beach_horse', 'greater_flamingo'], // the graphics card needs longest for these: they are drawn first, behind the title
  // the map and the pilot. id: its name and her lines in en.js and pt.js; at: where the pin goes (without it, the line itself); pass: the kilometre of each pass, - when she says nothing
  places: [
    { id: 'airport', at: [-11200, 26500], pass: [-.3, 176] }, { id: 'vilankulo', at: [-10121, 23400], pass: [6.2, -10.4] }, { id: 'sandbanks', pass: [16.2] }, { id: 'magaruque', at: [658, 21516], pass: [23.2, 147] }, { id: 'benguerra', at: [2116, 10515], pass: [34.5, 136.5] },
    { id: 'seagrass', pass: [49.5] }, { id: 'santa_carolina', at: [-7805, -17541], pass: [64.6] }, { id: 'north_banks', pass: [81.5] }, { id: 'light', at: [7499, -26841], pass: [94.6] }, { id: 'dunes', at: [7340, -19000], pass: [101.6] },
    { id: 'reef', at: [8671, 3780], pass: [125.6] }, { id: 'bangue', at: [3786, 29630], pass: [155] }, { id: 'homewater', pass: [166.5] },
  ],
  hers: [27.8, 41, 57, 69.5, 88.6, 107.6, 116, 131, 161], // what lies on her side, for when the photographer's own window has nothing but water: one line each in en.js and pt.js
  horses: [[138.4, 838, [4, 5, 6], 'horses_benguerra'], [11.2, 1288, [4, 5, 6], 'horses_vilankulo']],
  fish: {
    // small groups, as they are counted from the air: along the channels and the sea grass, inside the islands and round Santa Carolina
    dugongs: [{ km: 33.2, right: 330, n: 2, bottom: 3.2 }, { km: 47.4, right: 300, n: 3, calf: 1, bottom: 3 }, { km: 53.4, right: 340, n: 5, bottom: 3.4 }, { km: 59.6, right: 280, n: 3, bottom: 3.2 }, { km: 67.6, right: 360, n: 2, calf: 1, bottom: 3 }, { km: 73, right: 300, n: 4, bottom: 3.4 }, { km: 148.6, right: 320, n: 2, bottom: 3 }],
    mantas: [{ km: 121.4, right: 300, n: 2 }, { km: 125.8, right: 420, n: 4 }, { km: 131.6, right: 340, n: 3 }],
    turtles: [{ km: 31.4, right: 290, kind: 'green_turtle', n: 2, bottom: 3 }, { km: 62.4, right: 300, kind: 'green_turtle', bottom: 3 }, { km: 66, right: 420, kind: 'green_turtle', n: 2, bottom: 3 }, { km: 124, right: 300, kind: 'green_turtle', n: 2, bottom: 4 }, { km: 127.8, right: 330, kind: 'green_turtle', n: 2, bottom: 4 }],
    dolphins: [{ km: 76.4, right: 330, n: 16 }, { km: 98.4, right: 260, n: 24 }, { km: 118.6, right: 320, n: 30 }, { km: 146, right: 340, n: 18 }],
    surf: [{ km: 112.6, right: 540, out: 80, bottom: 2.6 }, { km: 137.4, right: 760, out: 85, bottom: 2.6 }],
  },
  birds: {
    tern: 'greater_crested_tern',
    plunges: [[13.4, 330, 16], [24.4, 450, 14], [44, 300, 14], [78.6, 300, 18], [102.6, 300, 20], [120.6, 300, 18], [130.2, 330, 16], [144.6, 300, 18], [163, -320, 14]],
    plovers: [[17.4, 175, 9], [40, -15, 9], [85.2, 735, 12], [152.5, 450, 14]],
    pelicans: [[32, 280, 7, { y: 116, ax: 45, az: 35 }], [158, 260, 7, { y: 112, dir: -1, ax: 45, az: 35 }]],
    flamingos: [[15, 385, 150, { rx: 46, rz: 22, la: 85, lb: 110 }], [20, 555, 120, { rx: 40, rz: 18, la: 70, lb: 110 }], [85.2, 690, 170, { rx: 46, rz: 24, la: 85, lb: 110 }], [152.9, 560, 120, { rx: 40, rz: 18, la: 70, lb: 110 }], [165, -165, 90, { rx: 30, rz: 14, la: 60, lb: 110 }]],
    passing: { // [km, metres right, metres below us, number]
      greater_crested_tern: [[29.6, 80, 44, 7], [105.4, 85, 40, 9], [141.4, 85, 40, 8]],
      pink_backed_pelican: [[70.6, 130, 38, 5]],
      greater_flamingo: [[36.8, 120, 50, 15], [80.4, 120, 46, 13], [168.4, 120, 46, 11]],
    },
    gulls: [[9.8, 420, 12], [18.6, 120, 12], [27.6, 420, 10], [83.6, 200, 12], [121, 300, 10], [153.4, 260, 12], [172, 260, 10]], // where they always hang about
  },
};
