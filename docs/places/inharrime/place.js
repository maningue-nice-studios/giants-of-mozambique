// The lagoons of Inharrime: from the strip of Quissico east along the string of lagoons, round the lagoon of Poelela and the town of Inharrime, over the place where the dark river meets the green water, out to the lighthouse of Závora, and home along the empty ocean beach with the dunes and the lagoons behind them. The afternoon of 24 December. Its words are in en.js and pt.js.
// Where things are is given along the line of flight: [kilometre, metres to the right of the aeroplane (- left), ...], or in world metres [x east, z south]. Lagoons, dunes and beach lie to the right.
// Sources for the animals, the music and the places: research/inharrime.json. That the orchestras play by the water this afternoon is invented, and so is where the animals are.
export default {
  origin: [699000, 7282000],          // UTM 36S, between the lagoon of Quissico and the lagoon of Poelela
  lat: -24.6, hours: [14.6, 17.5, 1], morning: false, // the light at take-off, at landing, and how late it changes: on a clock in Mozambique
  title: 16.6,                        // the light behind the title
  soft: true,                         // sand everywhere, no bedrock: no gullies and ledges are cut into the slopes, see js/world/bake.js
  santa: 28.8, look: { out: [-1.1, -.27], home: [-1.12, -.25] }, star: 'timbila',
  // what the notebook asks for. size: metres that count for framing. level: 1 easy .. 4 rare
  subjects: [
    ['timbila', 'people', 13, 1], ['beach_morning', 'people', 12, 1], ['dive_boat', 'people', 8, 1],
    ['manta_ray', 'ocean', 4.5, 4], ['whale_shark', 'ocean', 7, 3], ['bottlenose_dolphin', 'ocean', 2.6, 1], ['humpback_dolphin', 'ocean', 2.5, 2], ['loggerhead_turtle', 'ocean', 1.3, 2], ['leatherback_turtle', 'ocean', 2, 3],
    ['turtle_tracks', 'shore', 20, 2],
    ['quissico_lagoon', 'places', 1100, 1], ['long_lagoon', 'places', 1200, 1], ['poelela', 'places', 1300, 1], ['two_waters', 'places', 500, 2], ['jade_lake', 'places', 700, 2], ['zavora_light', 'places', 20, 2], ['high_dunes', 'places', 900, 1],
    ['passing_boat', 'extra', 7, 1], ['santa', 'secret', 3, 3],
  ],
  dear: ['manta_ray', 'whale_shark', 'bottlenose_dolphin', 'leatherback_turtle', 'turtle_tracks'], // the graphics card needs longest for these: they are drawn first, behind the title
  // the map and the pilot. id: its name and her lines in en.js and pt.js; at: where the pin goes (without it, the line itself); pass: the kilometre of each pass, - when she says nothing
  places: [
    { id: 'airfield', at: [-23737, 15415], pass: [-.3, 173.6] }, { id: 'quissico', at: [-20600, 18900], pass: [3.6] }, { id: 'cashew', pass: [13] }, { id: 'long_lagoon', at: [500, 10900], pass: [25.4] }, { id: 'channels', pass: [36] }, { id: 'poelela', at: [2400, -1500], pass: [55] },
    { id: 'waters', at: [4500, -7650], pass: [61.4] }, { id: 'inharrime', at: [6300, -9600], pass: [66.4] }, { id: 'poelela_east', at: [9000, -6900], pass: [71.6] }, { id: 'light', at: [23605, -4068], pass: [89] }, { id: 'jade', at: [18250, 1000], pass: [96.8] },
    { id: 'ocean', pass: [106.4] }, { id: 'dunes', at: [6300, 10400], pass: [113] }, { id: 'long_beach', pass: [133.6] }, { id: 'evening', at: [-31000, 22900], pass: [159.6] },
  ],
  hers: [1.4, 9, 18, 31.4, 41, 49.6, 58, 76.6, 82.4, 93.2, 101.6, 120, 127, 143, 151.4, 168], // what lies on her side, for when the photographer's own window has nothing but water: one line each in en.js and pt.js
  // the crawls of the last nights, see js/life/tracks.js
  tracks: [{ km: 109.6, right: 590, kind: 'loggerhead_turtle' }, { km: 118, right: 590, kind: 'leatherback_turtle' }, { km: 118.4, right: 590, kind: 'loggerhead_turtle' }, { km: 131.2, right: 590, kind: 'loggerhead_turtle' }, { km: 145.6, right: 590, kind: 'leatherback_turtle' }],
  monkeys: [],
  fish: {
    mantas: [{ km: 88.6, right: 260, n: 4 }, { km: 105, right: 200, n: 5 }],
    whale_sharks: [{ km: 122.6, right: 300 }],
    dugongs: [],
    turtles: [{ km: 108.2, right: 320, kind: 'loggerhead_turtle', n: 2, bottom: 5 }, { km: 116.4, right: 320, kind: 'leatherback_turtle', bottom: 5 }, { km: 128.6, right: 320, kind: 'loggerhead_turtle', n: 2, bottom: 5 }, { km: 138.8, right: 320, kind: 'leatherback_turtle', bottom: 5 }],
    dolphins: [{ km: 103.4, right: 330, n: 16 }, { km: 125, right: 330, n: 24 }, { km: 141.4, right: 330, n: 18 }],
    surf: [{ km: 111.4, right: 510, out: 90, bottom: 2.6 }, { km: 134.8, right: 510, out: 90, bottom: 2.6 }],
  },
  birds: { plunges: [], plovers: [], pelicans: [], flamingos: [], passing: {}, gulls: [] },
};
