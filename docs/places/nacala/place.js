// Nacala to the Ilha de Mocambique: over the town and up its deep bay, past the harbour, along the reef to Cabo Melamo, down the long white beach and the turquoise bays of Crusse, over the open sea to the lighthouse of Goa, once and a half round the Ilha, and down at Lumbo. The afternoon of 24 December. Its words are in en.js and pt.js.
// Where things are is given along the line of flight: [kilometre, metres to the right of the aeroplane (- left), ...], or in world metres [x east, z south]. Land lies to the right nearly all the way.
// Sources for the animals and the places: research/nacala.json. Where the dolphins and turtles swim this afternoon is invented.
export default {
  origin: [684000, 8370000],          // UTM 37S, on the coast between the two
  lat: -14.8, hours: [14.6, 17.1, 1], morning: false, // the light at take-off, at landing, and how late it changes: on a clock in Mozambique, where the sun sets early this far east
  title: 128.4,                       // the light behind the title
  plains: [[4000, -6000, 7000, 24000], [7800, 34950, 700, 500]], // the plateau behind Nacala: fields, cashew and mango, few palms; and the scrub of Goa
  city: [[-1500, -21500, 3600, 7500], [2500, 33100, 1500, 1500]], // Nacala and the Ilha, ellipses [x, z, half width, half height]: from afar the ground keeps the colours of the satellite
  quarters: [[2300, 32980, 340, 330, 'stone'], [2800, 32600, 480, 330, 'stone'], [3250, 32450, 300, 300, 'stone'], [1850, 33750, 480, 580, 'macuti']], // the two towns of the island, see js/scenery/towns.js
  santa: 100, look: { out: [-1.1, -.27], home: [-1.12, -.25] }, star: 'fort',
  // what the notebook asks for. size: metres that count for framing. level: 1 easy .. 4 rare
  subjects: [
    ['fort', 'places', 210, 1], ['stone_town', 'places', 520, 1], ['macuti_town', 'places', 420, 1], ['palace', 'places', 62, 2], ['baluarte', 'places', 17, 3], ['ilha_bridge', 'places', 700, 1], ['goa_light', 'places', 36, 2],
    ['port', 'places', 380, 1], ['melamo', 'places', 520, 1], ['white_beach', 'places', 600, 1], ['crusse', 'places', 620, 1], ['quitangonha', 'places', 560, 1],
    ['bottlenose_dolphin', 'ocean', 2.6, 1], ['green_turtle', 'ocean', 1.4, 2],
    ['tufo', 'people', 12, 2], ['dhow', 'people', 11, 1], ['gatherers', 'people', 12, 1], ['beach_morning', 'people', 12, 1],
    ['passing_boat', 'extra', 7, 1], ['santa', 'secret', 3, 3],
  ],
  dear: ['bottlenose_dolphin', 'green_turtle'], // the graphics card needs longest for these: they are drawn first, behind the title
  // the map and the pilot. id: its name and her lines in en.js and pt.js; at: where the pin goes (without it, the line itself); pass: the kilometre of each pass, - when she says nothing
  places: [
    { id: 'airport', at: [400, -27300], pass: [-.3] }, { id: 'town', at: [-1500, -19500], pass: [8.4] }, { id: 'harbour', at: [-4300, -21780], pass: [16.6] }, { id: 'veloso', at: [-3000, -31300], pass: [25.6] }, { id: 'reef', pass: [36] }, { id: 'cape', at: [10500, -36000], pass: [43.4] },
    { id: 'long_beach', at: [12750, -30200], pass: [50.6] }, { id: 'inlet', at: [13500, -23000], pass: [58.8] }, { id: 'matibane', at: [12500, -4000], pass: [78] }, { id: 'crusse', at: [13100, 6250], pass: [87.8] }, { id: 'quitangonha', at: [12080, 13500], pass: [95] }, { id: 'open_sea', pass: [103] },
    { id: 'goa', at: [7800, 34950], pass: [116.4] }, { id: 'ilha', at: [2550, 32800], pass: [125] }, { id: 'macuti', at: [1830, 33720], pass: [129.6] }, { id: 'bridge', at: [-20, 33971], pass: [132.6, 144.4] }, { id: 'stone', at: [2640, 32650], pass: [135.4] }, { id: 'fort', at: [3420, 32262], pass: [137.6] }, { id: 'lumbo', at: [-4280, 32660], pass: [151.4] },
  ],
  hers: [3.4, 12.6, 21.8, 31, 40, 47.4, 55, 63.4, 67.6, 71.6, 74.8, 82.6, 91.8, 99.6, 107.4, 111.8, 121.6, 140.6, 148], // what lies on her side, for when the photographer's own window has nothing but water: one line each in en.js and pt.js
  tracks: [], monkeys: [], herds: {},
  fish: {
    turtles: [{ km: 34.6, right: 330, kind: 'green_turtle', n: 2, bottom: 3.4 }, { km: 54, right: 330, kind: 'green_turtle', n: 2, bottom: 2.4 }, { km: 57.4, right: 340, kind: 'green_turtle', bottom: 2.4 }, { km: 90, right: 420, kind: 'green_turtle', bottom: 3 }],
    dolphins: [{ km: 38.6, right: 330, n: 22 }, { km: 66, right: 330, n: 28 }, { km: 85, right: 320, n: 24 }, { km: 110, right: 300, n: 40 }, { km: 123.4, right: 320, n: 24 }],
    surf: [],
  },
  birds: { plunges: [], plovers: [], pelicans: [], flamingos: [], passing: {}, gulls: [] },
};
