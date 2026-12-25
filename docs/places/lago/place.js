// Lake Niassa: from the strip of Metangula north along the shore, past Chuanga, Messumba and the coves of the Manda Wilderness to Cóbuè; round over the hills; home across the open water with the evening to the right, and round the bay of Metangula.
// Where things are is given along the line of flight: [kilometre, metres to the right of the aeroplane (- left), ...], or in world metres [x east, z south].
// The lake takes the place of the sea: heights count from its water, about 474 metres above the real sea. Sources for the animals and the places: research/lago.json. Where the nests, the animals, the boats and the clouds of flies are this afternoon is invented.
import { open } from './spots.js';
export default {
  origin: [696000, 8628000],          // UTM 36S, on the shore north of Metangula
  lat: -12.4, hours: [15.4, 17.95, .8], morning: false, // the light at take-off, at landing, and how late it changes: the sun is high enough for the bottom of the lake on the way out, and goes down when we come home
  title: 112,                         // the light behind the title
  savanna: true,                      // no coconuts and no dune bush, see js/scenery/scatter.js
  soft: true,                         // hills of old earth and scrub: no bare cliffs, see js/world/bake.js
  trees: [.20, 118, 92],              // how many trees stand in the open, and which tones of the picture are woods
  open,                               // no trees round the people
  santa: 38.6, look: { out: [-1.1, -.29], home: [-1.12, -.22] }, star: 'cichlids',
  // what the notebook asks for. size: metres that count for framing. level: 1 easy .. 4 rare
  subjects: [
    ['cichlids', 'ocean', 30, 2], ['mbuna', 'ocean', 17, 3], ['lake_flies', 'ocean', 130, 1], ['otter', 'ocean', .75, 4],
    ['hippo', 'shore', 3, 2], ['crocodile', 'shore', 3, 3], ['vervet_monkey', 'shore', .8, 3],
    ['fish_eagle', 'birds', 1.6, 2], ['white_breasted_cormorant', 'birds', 1.5, 2], ['pied_kingfisher', 'birds', .47, 3],
    ['fishers', 'people', 7, 1], ['lamps', 'people', 150, 1], ['usipa', 'people', 13, 2], ['beach_morning', 'people', 12, 1],
    ['metangula', 'places', 700, 1], ['messumba', 'places', 620, 2], ['cove', 'places', 420, 1], ['spit', 'places', 900, 1], ['cobue', 'places', 620, 1], ['cobue_church', 'places', 54, 2], ['reeds', 'places', 460, 2], ['baobab', 'places', 16, 2], ['ferry', 'places', 32, 2],
    ['santa', 'secret', 3, 3],
  ],
  dear: ['hippo', 'cichlids'], // the graphics card needs longest for these: they are drawn first, behind the title
  // the map and the pilot. id: its name and her lines in en.js and pt.js; at: where the pin goes (without it, the line itself); pass: the kilometre of each pass, - when she says nothing
  places: [
    { id: 'strip', at: [-190, 32760], pass: [-.3] }, { id: 'chuanga', at: [-1698, 25808], pass: [7.4] }, { id: 'messumba', at: [-1649, 23286], pass: [11.2] }, { id: 'nests', at: [-5700, 14900], pass: [19.4] }, { id: 'spit', at: [-12500, 3000], pass: [33.2] }, { id: 'manda', pass: [45] }, { id: 'nkwichi', at: [-10365, -21826], pass: [60.2] }, { id: 'reeds', at: [-5400, -28900], pass: [71.6] }, { id: 'cobue', at: [-4600, -29500], pass: [73.6] },
    { id: 'likoma', at: [-7300, -37500], pass: [78.4] }, { id: 'hills', pass: [85] }, { id: 'open', pass: [99.4] }, { id: 'flies', pass: [102.4] }, { id: 'lagoon', at: [-11790, 4000], pass: [123.6] }, { id: 'stars', pass: [130.6] }, { id: 'home', pass: [147.4] }, { id: 'metangula', at: [600, 32000], pass: [156.4] }, { id: 'bay', at: [900, 33300], pass: [163.4] },
  ],
  hers: [4, 15, 23, 27, 37.4, 41.4, 49.4, 53.6, 57.4, 67.4, 81.6, 89.6, 95, 106.4, 115.4, 111, 119.6, 134.8, 139.4, 143.4, 151.6], // what lies on her side, for when the photographer's own window has nothing: one line each in en.js and pt.js
  tideless: true, // a lake: only a narrow strip of the sand is wet
  tracks: [], monkeys: [[-9778, -19382, [8, 12, 16], 'monkeys_cove'], [-3708, 19438, [8, 12, 16], 'monkeys_shore']],
  herds: { // world metres: [x, z], how many at each picture quality
    hippo: [[-11785, 2665, [6, 9, 12], 'hippos_lagoon'], [-9780, 11525, [5, 7, 9], 'hippos_lagoon'], [-5640, -29010, [6, 8, 11], 'hippos_reeds'], [1210, 34330, [5, 8, 10], 'hippos_bay']],
    crocodile: [[-11830, 2740, [4, 5, 7]], [-9740, 11600, [3, 4, 6]], [-5760, -28880, [4, 6, 8]]],
  },
  // the life of the lake, see js/life/lake.js. right: metres to the right, bottom: how deep the ground lies there
  nests: [{ km: 8.7, right: 255, bottom: 3 }, { km: 13.6, right: 350, bottom: 3.4 }, { km: 21.0, right: 315, bottom: 3 }, { km: 24.3, right: 300, bottom: 3.4 }, { km: 34.7, right: 300, bottom: 3 }, { km: 52.2, right: 350, bottom: 3.6 }, { km: 61.6, right: 265, bottom: 3 }, { km: 73.0, right: 330, bottom: 3.2 }],
  rocks: [{ km: 28.2, right: 340, bottom: 3.2 }, { km: 48.3, right: 330, bottom: 3 }, { km: 56.6, right: 360, bottom: 3.2 }, { km: 64.7, right: 270, bottom: 3 }, { km: 69.5, right: 300, bottom: 3 }],
  otters: [{ km: 30.5, right: 190, n: 3 }, { km: 58.2, right: 230, n: 3 }, { km: 62.9, right: 210, n: 4 }],
  flies: [{ km: 78.9, right: 900, high: 300, wide: 70 }, { km: 100.9, right: 1500, high: 420, wide: 110 }, { km: 102.6, right: 760, high: 330, wide: 74 }, { km: 104.4, right: 2600, high: 520, wide: 150 }, { km: 106.2, right: 1300, high: 360, wide: 84 }, { km: 107.8, right: 3600, high: 560, wide: 170 }, { km: 109.4, right: 680, high: 300, wide: 66 }, { km: 111.2, right: 2000, high: 440, wide: 110 }, { km: 113, right: 3000, high: 520, wide: 140 }, { km: 114.8, right: 1150, high: 380, wide: 86 }, { km: 116.8, right: 2400, high: 460, wide: 120 }, { km: 119, right: 1700, high: 420, wide: 96 }, { km: 121, right: 3400, high: 540, wide: 160 }, { km: 133.6, right: 2700, high: 460, wide: 120 }, { km: 139, right: 3300, high: 500, wide: 140 }, { km: 144.6, right: 2100, high: 400, wide: 96 }],
  lamps: [[126.5, 160, 620, 4600, 190]], stars: [[133, 1200], [138, 1300], [144.6, 1300], [150.6, 1300], [155, 1300]], // [from km, to km, metres right from, to, number]; [km, right]: where to look
  fish: { turtles: [], dolphins: [], surf: [] },
  birds: { nogulls: true, plunges: [], plovers: [], pelicans: [], flamingos: [], gulls: [], passing: {
    fish_eagle: [[10.2, 75, 30, 2], [36.2, 75, 30, 2], [59.2, 75, 30, 2], [71, 75, 28, 2], [126.6, 75, 30, 2]], white_breasted_cormorant: [[6.2, 80, 40, 7], [31.6, 80, 40, 9], [66.6, 80, 40, 8], [104.8, 85, 40, 9], [137.4, 80, 36, 7]], pied_kingfisher: [[17.4, 42, 16, 3], [43, 42, 16, 2], [70.4, 42, 16, 3], [129, 42, 16, 2]] } }, // [km, metres right, metres below us, number]
};
