// Cahora Bassa: no sea, but two waters. From the airfield of Songo over the rim into the gorge, up the Zambezi to the dam and once round it with the clock; along the narrow arm of the lake to the islands of the Chicoa basin, round them, and home along the southern shore, past the pylons and once round the town.
// Where things are is given along the line of flight: [kilometre, metres to the right of the aeroplane (- left), ...], or in world metres [x east, z south].
// The lake takes the place of the sea: heights count from its water, 320.8 metres above the real sea. The river below the dam lies lower still, see water.js. Sources for the animals and the places: research/cahora.json. Where the animals and the boats are this morning is invented.
import { level, levelGLSL, RIVER } from './water.js';
export default {
  origin: [468000, 8276000],          // UTM 36S, just above the dam
  lat: -15.6, hours: [6.8, 9.4, 1], morning: true, // the light at take-off, at landing, and how late it changes
  title: 14.4,                        // the light behind the title
  savanna: true,                      // no coconuts and no dune bush, see js/scenery/scatter.js
  trees: [.012, 112, 92],              // the bush of these hills: how many trees stand in the open, and which tones of the picture are woods
  mountains: true,                    // the hills stand before the sun, and steep ground is bare rock, see js/world/surface.js and land.js
  level, levelGLSL, low: RIVER,       // how high the water stands at each place
  santa: 62.4, look: { out: [-1.1, -.3], home: [-1.12, -.27] }, star: 'dam',
  // what the notebook asks for. size: metres that count for framing. level: 1 easy .. 4 rare
  subjects: [
    ['hippo', 'shore', 3, 1], ['crocodile', 'shore', 3, 2], ['elephant', 'shore', 3.4, 3],
    ['fish_eagle', 'birds', 1.6, 2],
    ['kapenta_drying', 'people', 13, 2], ['rig', 'places', 13, 1], ['fish_farm', 'places', 90, 2],
    ['dam', 'places', 210, 1], ['gorge', 'places', 620, 1], ['arm', 'places', 760, 1], ['islands', 'places', 620, 1], ['baobab', 'places', 16, 2], ['pylons', 'places', 150, 2], ['converter', 'places', 220, 2], ['songo', 'places', 520, 1],
    ['passing_boat', 'extra', 7, 1], ['santa', 'secret', 3, 3],
  ],
  dear: ['hippo', 'elephant'], // the graphics card needs longest for these: they are drawn first, behind the title
  // the map and the pilot. id: its name and her lines in en.js and pt.js; at: where the pin goes (without it, the line itself); pass: the kilometre of each pass, - when she says nothing
  places: [
    { id: 'airfield', at: [7850, 1440], pass: [-.3, 98.6] }, { id: 'rim', pass: [3.2] }, { id: 'gorge', at: [4000, -3000], pass: [6.4] }, { id: 'dam', at: [340, -900], pass: [10.2] }, { id: 'round', pass: [13] }, { id: 'arm', at: [-4300, -3200], pass: [19.4] }, { id: 'kapenta', at: [-12000, -3100], pass: [25] }, { id: 'islands', at: [-20300, -2500], pass: [36.4] }, { id: 'basin', at: [-26500, -3900], pass: [44.8] },
    { id: 'village', at: [-28500, -700], pass: [50.4] }, { id: 'farm', at: [-25945, -125], pass: [54] }, { id: 'under', pass: [66] }, { id: 'back', pass: [76.2] }, { id: 'pylons', at: [1960, 1160], pass: [84] }, { id: 'converter', at: [5180, 2046], pass: [87.8] }, { id: 'songo', at: [7350, 2620], pass: [92.2] },
  ],
  hers: [5, 17.2, 22.4, 28.6, 32.4, 38.8, 42.6, 47.4, 57.4, 60.6, 63.8, 69.4, 73.2, 79.4, 82, 95.4], // what lies on her side, for when the photographer's own window has nothing: one line each in en.js and pt.js
  tracks: [], monkeys: [],
  herds: { // world metres: [x, z], how many at each picture quality
    elephant: [[[-23245, -2940], [5, 7, 8], 'walk', 'elephants_lake']],
    hippo: [[-19145, -2812, [6, 9, 12]], [-22243, -2562, [5, 8, 11]], [-23566, -2792, [6, 9, 12]], [-27325, -4035, [5, 8, 11]], [-27880, -922, [6, 9, 12]], [-24380, -36, [5, 8, 11]], [-16316, -2032, [5, 8, 11]]],
    crocodile: [[-19150, -2856, [4, 6, 8]], [-20305, -2497, [5, 7, 9]], [-29553, -546, [5, 7, 9]], [-26853, -424, [4, 6, 8]], [-30395, -3323, [4, 6, 8]]],
  },
  fish: { turtles: [], dolphins: [], surf: [] },
  birds: { nogulls: true, plunges: [], plovers: [], pelicans: [], flamingos: [], gulls: [], passing: { fish_eagle: [[21, 70, 26, 2], [34.2, 75, 30, 2], [48, 75, 30, 2], [58.4, 75, 30, 2], [71.8, 70, 26, 2]] } }, // [km, metres right, metres below us, number]
};
