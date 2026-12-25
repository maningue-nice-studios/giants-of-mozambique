// The Niassa Reserve: no sea, but a river with sandbanks. From the strip of Mecula past the town and round the foot of the mountain to its cliffs; away through the rock domes of Mbatamila and over the red woods to the Lugenda; down the river, once round the rocks beyond it with the clock, and home over the plain.
// Where things are is given along the line of flight: [kilometre, metres to the right of the aeroplane (- left), ...], or in world metres [x east, z south].
// Heights count from the water of the Lugenda where she meets it, 273 metres above the real sea. Sources for the animals and the places: research/niassa.json. Where the animals and the honey hunters are this afternoon is invented.
import { level, levelGLSL, RIVER } from './water.js';
import { HERDS, open } from './clear.js';
export default {
  origin: [359000, 8647000],          // UTM 37S, between the mountain and the river
  lat: -12.2, hours: [15.1, 17.5, 1], morning: false, // the light at take-off, at landing, and how late it changes: the sun goes down a little before six
  title: 60.6,                        // the light behind the title
  savanna: true,                      // no coconuts and no dune bush, see js/scenery/scatter.js
  trees: [.13, 122, 92],              // how many trees stand in the open, and which tones of the picture are woods
  bars: true,                         // nothing grows on the sandbanks of the river
  copper: .62,                        // the share of trees that have turned red and gold, as the miombo does in the dry season
  mountains: true,                    // the hills stand before the sun, and steep ground is bare rock, see js/world/surface.js and land.js
  granite: true,                      // and that rock is one smooth stone with streaks of water
  level, levelGLSL, low: RIVER,       // how high the river stands at each place
  open,                               // no trees round the herds and the honey trees
  santa: 65.5, look: { out: [-1.1, -.27], home: [-1.12, -.27] }, star: 'honey',
  // what the notebook asks for. size: metres that count for framing. level: 1 easy .. 4 rare
  subjects: [
    ['honey', 'people', 9, 2],
    ['elephant', 'shore', 3.4, 1], ['sable', 'shore', 2.1, 2], ['wildebeest', 'shore', 2.0, 2], ['wild_dog', 'shore', 1.1, 3], ['buffalo', 'shore', 2.2, 1], ['zebra', 'shore', 2.1, 2], ['waterbuck', 'shore', 1.9, 2], ['lion', 'shore', 1.9, 3], ['hippo', 'shore', 3, 1], ['crocodile', 'shore', 3, 2],
    ['african_skimmer', 'birds', 1.1, 3],
    ['serra', 'places', 1100, 1], ['domes', 'places', 760, 1], ['lugenda', 'places', 520, 1], ['rocks', 'places', 760, 1], ['woods', 'places', 700, 1], ['mecula', 'places', 560, 1],
    ['santa', 'secret', 3, 3],
  ],
  dear: ['elephant', 'sable', 'wild_dog', 'hippo'], // the graphics card needs longest for these: they are drawn first, behind the title
  // the map and the pilot. id: its name and her lines in en.js and pt.js; at: where the pin goes (without it, the line itself); pass: the kilometre of each pass, - when she says nothing
  places: [
    { id: 'airfield', at: [-1807, -13044], pass: [-.3, 118.4] }, { id: 'mecula', at: [-3450, -13250], pass: [1.8] }, { id: 'serra', at: [-8000, -15800], pass: [8.4] }, { id: 'cliffs', pass: [15] }, { id: 'domes', at: [-15800, -5000], pass: [24.4] }, { id: 'woods', at: [-9000, 4000], pass: [35.4] }, { id: 'honey', at: [800, 13490], pass: [45.2] },
    { id: 'lugenda', at: [5450, 11150], pass: [53.6] }, { id: 'sand', at: [9400, 5700], pass: [62] }, { id: 'crossing', at: [16600, 2700], pass: [71.6] }, { id: 'rocks', at: [15700, 8600], pass: [76.6] }, { id: 'behind', pass: [84.6] }, { id: 'camp', at: [12430, 5670], pass: [92.4] }, { id: 'plain', pass: [101.6] }, { id: 'home', at: [-3400, -7600], pass: [111] },
  ],
  hers: [5, 11.4, 18, 22.4, 28.4, 31.6, 38, 43, 49, 56.8, 59.4, 67.4, 74.2, 79.6, 88, 96.4, 104, 108.4], // what lies on her side, for when the photographer's own window has nothing: one line each in en.js and pt.js
  tracks: [], monkeys: [],
  herds: { ...HERDS,
    hippo: [[4950, 11605, [6, 9, 12]], [6075, 8806, [6, 9, 12]], [7275, 7330, [6, 9, 12]], [10115, 5085, [6, 9, 12]], [12080, 4520, [6, 9, 12]], [15372, 2930, [6, 9, 12]]],
    crocodile: [[5304, 10978, [3, 5, 7]], [5903, 9370, [3, 5, 7]], [7854, 6509, [3, 5, 7]], [9598, 5244, [3, 5, 7]]] },
  fish: { turtles: [], dolphins: [], surf: [] },
  birds: { nogulls: true, plunges: [], plovers: [], pelicans: [], flamingos: [], gulls: [], passing: { african_skimmer: [[55.6, 75, 30, 7], [61, 80, 32, 9], [68.6, 80, 32, 8]] } }, // [km, metres right, metres below us, number]
};
