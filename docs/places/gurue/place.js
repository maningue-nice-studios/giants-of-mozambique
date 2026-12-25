// Gurúè: no sea and no lake, but mountains. From the grass strip past the town and its tea into the valley of the Licungo; past the waterfall, behind the massif and once round Monte Namuli with the clock; over the plateau of Muretha and the valley of the Malema, down over the edge, and home along the foot of the mountains, over tea and macadamia.
// Where things are is given along the line of flight: [kilometre, metres to the right of the aeroplane (- left), ...], or in world metres [x east, z south].
// Heights count from 450 metres above the real sea, lower than anything she flies over. Sources for the animals and the places: research/gurue.json. Where the animals and the people are this morning is invented.
import { inTea } from './fields.js';
export default {
  origin: [285000, 8292000],          // UTM 37S, between the town and the mountains
  lat: -15.45, hours: [7.6, 10, 1], morning: true, // the light at take-off, at landing, and how late it changes
  title: 62.7,                        // the light behind the title
  savanna: true,                      // no coconuts and no dune bush, see js/scenery/scatter.js
  trees: [.02, 100, 74],              // how many trees stand in the open, and which tones of the picture are woods
  mountains: true,                    // the hills stand before the sun, and steep ground is bare rock, see js/world/surface.js and land.js
  granite: true,                      // and that rock is one smooth stone with streaks of water
  open: inTea,    // nothing else grows in the tea and between the macadamia
  santa: 82.5, santaAt: [-10508, -4285, 34], look: { out: [-1.1, -.24], home: [-1.12, -.27] }, star: 'pickers',
  // what the notebook asks for. size: metres that count for framing. level: 1 easy .. 4 rare
  subjects: [
    ['pickers', 'people', 15, 1], ['potatoes', 'people', 13, 2], ['football', 'people', 22, 3],
    ['cattle', 'shore', 2.1, 2], ['white_necked_raven', 'birds', .97, 2], ['augur_buzzard', 'birds', 1.35, 3],
    ['namuli', 'places', 1250, 1], ['falls', 'places', 150, 2], ['valley', 'places', 760, 1], ['plateau', 'places', 620, 1], ['malema', 'places', 760, 1], ['tea', 'places', 520, 1], ['factory', 'places', 130, 2], ['house', 'places', 20, 3], ['orchard', 'places', 560, 1], ['town', 'places', 620, 1],
    ['santa', 'secret', 3, 3],
  ],
  dear: ['cattle'], // the graphics card needs longest for these: they are drawn first, behind the title
  // the map and the pilot. id: its name and her lines in en.js and pt.js; at: where the pin goes (without it, the line itself); pass: the kilometre of each pass, - when she says nothing
  places: [
    { id: 'airfield', at: [-600, 7316], pass: [-.3, 106.3] }, { id: 'town', at: [-1350, 3100], pass: [4.2] }, { id: 'gate', pass: [7.9] }, { id: 'falls', at: [-2043, -3110], pass: [10.9] }, { id: 'valley', at: [-1500, -5300], pass: [14.9] }, { id: 'behind', pass: [20.7] }, { id: 'namuli', at: [6728, -9272], pass: [24.9] }, { id: 'round', pass: [29.7] },
    { id: 'plateau', at: [3850, -6050], pass: [36.1] }, { id: 'malema', at: [8700, -2500], pass: [42.9] }, { id: 'edge', pass: [48.9] }, { id: 'estate', at: [4600, 2700], pass: [55.7] }, { id: 'factory', at: [1235, 4775], pass: [59.7] }, { id: 'tea', at: [900, 3500], pass: [62.7] }, { id: 'house', at: [-3600, 60], pass: [67.3] }, { id: 'orchard', at: [-10400, -3400], pass: [76.7] }, { id: 'plain', pass: [95.3] },
  ],
  hers: [6.4, 12.9, 17.5, 22.7, 27.5, 32.5, 39.5, 45.7, 51.9, 53.9, 57.9, 65.3, 70.3, 73.7, 80.7, 84.9, 89.7, 99.7], // what lies on her side, for when the photographer's own window has nothing: one line each in en.js and pt.js
  tracks: [], monkeys: [],
  herds: { // world metres: [x, z], how many at each picture quality
    cattle: [[[357, -9246], [9, 14, 18], 'feed', 'cattle_high'], [[5716, -10555], [9, 13, 17], 'feed', 'cattle_high'], [[8035, -4010], [9, 14, 18], 'walk', 'cattle_high'], [[9679, -3474], [10, 16, 22], 'feed', 'cattle_malema']],
  },
  fish: { turtles: [], dolphins: [], surf: [] },
  birds: { nogulls: true, plunges: [], plovers: [], pelicans: [], flamingos: [], gulls: [], passing: { white_necked_raven: [[14.1, 65, 14, 3], [26.7, 65, 12, 4], [33.9, 60, 12, 3], [47.5, 65, 14, 3]], augur_buzzard: [[21.9, 70, 16, 2], [30.9, 70, 14, 2], [37.9, 70, 16, 2]] } }, // [km, metres right, metres below us, number]
};
