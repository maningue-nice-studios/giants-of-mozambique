// Chimanimani: no sea and no lake, but the highest mountain of Mozambique. From a farm strip past Dombe and up the Mussapa along the forest of Moribane; round the northern end of the mountains, into the green bowl under Monte Binga, along its wall and over the saddle, close past the summit and always on the Mozambican side; over the plateau to the falls of the Mufomodzi, down its gorge, and home over the plain and its papyrus.
// Where things are is given along the line of flight: [kilometre, metres to the right of the aeroplane (- left), ...], or in world metres [x east, z south].
// Heights count from 20 metres above the real sea, lower than anything she flies over. Sources for the animals and the places: research/chimanimani.json. Where the animals and the people are this morning is invented.
import { HERDS, open } from './clear.js';
export default {
  origin: [526000, 7806000],          // UTM 36S, between Dombe and the mountains
  lat: -19.85, hours: [6.4, 9.4, 1], morning: true, // the light at take-off, at landing, and how late it changes
  title: 92.4,                        // the light behind the title
  savanna: true,                      // no coconuts and no dune bush, see js/scenery/scatter.js
  trees: [.02, 100, 74],              // how many trees stand in the open, and which tones of the picture are woods
  mountains: true,                    // the hills stand before the sun, and steep ground is bare rock, see js/world/surface.js and land.js
  stony: 1000,                        // above this height, what is grey in the picture is bare quartzite, see js/world/land.js
  rivers: true,                       // the rivers lie at every height, not only at the bottom of the map, see js/world/surface.js
  open,                               // no trees round the herds and the people, nor in the papyrus
  santa: 27, santaAt: [4850, 2450, 22, 0], look: { out: [-1.1, -.24], home: [-1.12, -.27] }, star: 'walkers',
  // what the notebook asks for. size: metres that count for framing. level: 1 easy .. 4 rare
  subjects: [
    ['walkers', 'people', 9, 2], ['hives', 'people', 20, 2], ['mats', 'people', 13, 2],
    ['elephant', 'shore', 3.4, 2], ['eland', 'shore', 2.7, 2], ['sable', 'shore', 2.1, 2], ['waterbuck', 'shore', 1.9, 3], ['white_necked_raven', 'birds', .97, 2], ['augur_buzzard', 'birds', 1.35, 3],
    ['binga', 'places', 620, 1], ['wall', 'places', 900, 1], ['martins', 'places', 170, 1], ['gossamer', 'places', 130, 2], ['plateau', 'places', 620, 1], ['gorge', 'places', 640, 1], ['moribane', 'places', 1000, 1], ['swamp', 'places', 700, 1], ['dombe', 'places', 900, 1],
    ['santa', 'secret', 3, 3],
  ],
  dear: ['elephant', 'eland', 'sable'], // the graphics card needs longest for these: they are drawn first, behind the title
  // the map and the pilot. id: its name and her lines in en.js and pt.js; at: where the pin goes (without it, the line itself); pass: the kilometre of each pass, - when she says nothing
  places: [
    { id: 'airfield', at: [23499, 15468], pass: [-.3, 161.6] }, { id: 'dombe', at: [15300, 13600], pass: [7.6] }, { id: 'mussapa', at: [4800, 1500], pass: [24.4] }, { id: 'fence', at: [3157, -3852], pass: [32] }, { id: 'moribane', at: [6000, -8600], pass: [37] }, { id: 'foothills', at: [-8000, -22000], pass: [53] }, { id: 'north', pass: [66.4] },
    { id: 'wall', at: [-20300, -8000], pass: [77.6] }, { id: 'binga', at: [-19480, -7260], pass: [85] }, { id: 'plateau', at: [-17800, -500], pass: [92.8] }, { id: 'martins', at: [-13620, -6880], pass: [99.4] }, { id: 'gorge', pass: [109] }, { id: 'gossamer', at: [-11080, 4925], pass: [115.4] }, { id: 'down', at: [-10300, 7000], pass: [120.2] }, { id: 'swamp', at: [2050, 5400], pass: [128.8] }, { id: 'home', at: [15800, 13300], pass: [144] },
  ],
  hers: [4.4, 12.6, 17, 21, 28, 41, 45.6, 49.4, 58, 62, 70.6, 74.2, 96, 106, 112.6, 124.4, 134, 138.4, 150, 155.6], // what lies on her side, for when the photographer's own window has nothing: one line each in en.js and pt.js
  tracks: [], monkeys: [],
  herds: HERDS,
  fish: { turtles: [], dolphins: [], surf: [] },
  birds: { nogulls: true, plunges: [], plovers: [], pelicans: [], flamingos: [], gulls: [], passing: { white_necked_raven: [[82.4, 65, 14, 3], [91.4, 65, 12, 4], [98.2, 60, 12, 3], [107.4, 65, 14, 3]], augur_buzzard: [[60.4, 70, 16, 2], [76, 70, 14, 2], [113.6, 70, 16, 2]] } }, // [km, metres right, metres below us, number]
};
