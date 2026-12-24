// Massinga to Pomene: from the red strip of Massinga over the town to the coast, north along the coconut palms of Morrungulo and the long empty beach, round the mangroves and the bay of Pomene, past the ruin of the old hotel, and down on the grass strip of Pomene. The morning of 24 December, up to the minute when the sun stands straight overhead. Its words are in en.js and pt.js.
// Where things are is given along the line of flight: [kilometre, metres to the right of the aeroplane (- left), ...], or in world metres [x east, z south]. Beach, bay and dunes lie to the right.
// Sources for the animals and the places: research/pomene.json. Where exactly the animals are on this morning is invented.
export default {
  origin: [755000, 7441000],          // UTM 36S, on the coast between Morrungulo and Pomene
  lat: -23.1, hours: [9.0, 11.5, 1], morning: true, // the light at take-off, at landing, and how late it changes: on a clock in Mozambique. The Tropic of Capricorn passes just south of Massinga, so on this day the sun is overhead at about twenty to twelve
  title: 8.7,                         // the light behind the title
  soft: true,                         // sand and red earth, no bedrock: no gullies and ledges are cut into the slopes, see js/world/bake.js
  plains: [[5200, -13500, 3600, 9000]], // the open country behind the dunes of Pomene: thickets, hardly a palm
  santa: 36.2, look: { out: [-1.1, -.27], home: [-1.12, -.25] }, star: 'manta_ray',
  // what the notebook asks for. size: metres that count for framing. level: 1 easy .. 4 rare
  subjects: [
    ['manta_ray', 'ocean', 4.5, 2], ['whale_shark', 'ocean', 7, 2], ['dugong', 'ocean', 2.7, 4], ['bottlenose_dolphin', 'ocean', 2.6, 1], ['humpback_dolphin', 'ocean', 2.5, 3], ['green_turtle', 'ocean', 1.4, 2], ['loggerhead_turtle', 'ocean', 1.3, 2], ['leatherback_turtle', 'ocean', 2, 3],
    ['vervet_monkey', 'shore', .65, 3],
    ['greater_flamingo', 'birds', 1.5, 2],
    ['morrungulo', 'places', 500, 1], ['mangroves', 'places', 1000, 1], ['pomene_bay', 'places', 900, 1], ['pomene_spit', 'places', 900, 1], ['hotel_pomene', 'places', 130, 1], ['blowhole', 'places', 16, 3], ['white_dunes', 'places', 900, 1],
    ['beach_morning', 'people', 12, 1], ['dive_boat', 'people', 8, 1],
    ['passing_boat', 'extra', 7, 1], ['santa', 'secret', 3, 3],
  ],
  dear: ['manta_ray', 'whale_shark', 'bottlenose_dolphin', 'greater_flamingo', 'dugong'], // the graphics card needs longest for these: they are drawn first, behind the title
  // the map and the pilot. id: its name and her lines in en.js and pt.js; at: where the pin goes (without it, the line itself); pass: the kilometre of each pass, - when she says nothing
  places: [
    { id: 'airfield', at: [-15840, 24640], pass: [-.3] }, { id: 'massinga', at: [-12000, 22900], pass: [7.4] }, { id: 'machambas', pass: [15.4] }, { id: 'coast', pass: [21.6] }, { id: 'morrungulo', at: [180, 13000], pass: [28.6] }, { id: 'reef', pass: [33] },
    { id: 'empty_beach', pass: [46] }, { id: 'mangroves', at: [9900, -20850], pass: [65.4] }, { id: 'bay', at: [6900, -23000], pass: [70.4] }, { id: 'spit', at: [6100, -25900], pass: [85.4] }, { id: 'hotel', at: [11830, -21540], pass: [93.4] }, { id: 'long_beach', pass: [101] },
    { id: 'dunes', at: [3450, -6000], pass: [112] }, { id: 'plain', pass: [125] }, { id: 'strip', at: [8585, -19570], pass: [139.6] },
  ],
  hers: [4.4, 12.4, 19, 26.2, 41, 54, 59.6, 78.2, 82.4, 98.2, 107, 119, 132], // what lies on her side, for when the photographer's own window has nothing but water: one line each in en.js and pt.js
  monkeys: [[53, 14841, [7, 10, 14], 'monkeys_morrungulo'], [9387, -14676, [7, 10, 13]], [8962, -17188, [7, 10, 13], 'monkeys_pomene']], // world metres, how many at each picture quality
  fish: {
    mantas: [{ km: 29.4, right: 350, n: 5 }, { km: 33.4, right: 340, n: 6 }, { km: 97.6, right: 190, n: 3 }, { km: 103.6, right: 200, n: 5 }],
    whale_sharks: [{ km: 34.8, right: 420 }, { km: 96.4, right: 300, n: 2 }],
    dugongs: [{ km: 72.7, right: 430, n: 2, calf: 1, bottom: 2.6 }],
    turtles: [{ km: 27.4, right: 400, kind: 'green_turtle', n: 2, bottom: 3.4 }, { km: 32, right: 400, kind: 'loggerhead_turtle', n: 2, bottom: 4 }, { km: 99.4, right: 320, kind: 'leatherback_turtle', bottom: 5 }, { km: 105.4, right: 330, kind: 'loggerhead_turtle', n: 2, bottom: 5 }, { km: 109.6, right: 320, kind: 'leatherback_turtle', bottom: 5 }],
    dolphins: [{ km: 25, right: 520, n: 16 }, { km: 83.8, right: 330, n: 22 }, { km: 102.2, right: 330, n: 24 }],
    surf: [{ km: 44.4, right: 420, out: 90, bottom: 2.6 }, { km: 107.6, right: 510, out: 90, bottom: 2.6 }],
  },
  birds: {
    plunges: [], plovers: [], pelicans: [],
    flamingos: [[70.9, 560, 130, { rx: 46, rz: 22, la: 85, lb: 110 }], [73.9, 330, 90, { rx: 34, rz: 16, la: 60, lb: 110 }]],
    passing: { greater_flamingo: [[68.6, 120, 50, 13], [87.2, 120, 46, 11]] }, // [km, metres right, metres below us, number]
    gulls: [], // where they always hang about
  },
};
