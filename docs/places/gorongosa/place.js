// Gorongosa: no sea. From the grass strip of Chitengo over the woods to the plain of the Mussicadzi and once round the Lion House; round Lake Urema with the clock, over the floodplain where the herds stand, past the Hippo House and the trees full of storks; home over the woods, along the brown Pungue and round the village of Vinho.
// Where things are is given along the line of flight: [kilometre, metres to the right of the aeroplane (- left), ...], or in world metres [x east, z south]. Lake, plain and river lie to the right.
// Lake Urema takes the place of the sea: heights count from its water, 18.5 metres above the real sea. Sources for the animals and the places: research/gorongosa.json. Where the animals stand this morning is invented.
import { AT, NESTS } from './colony.js';
export default {
  origin: [652000, 7908000],          // UTM 36S, over the west of the lake
  lat: -18.9, hours: [6.0, 8.2, 1], morning: true, // the light at take-off, at landing, and how late it changes: on a clock in Mozambique
  title: 71.0,                        // the light behind the title
  soft: true,                         // the mud of a floodplain, no bedrock: no gullies and ledges are cut into the slopes, see js/world/bake.js
  muddy: true,                        // the lake is brown after the rains, and stays so
  savanna: true,                      // no coconuts and no dune bush: trees stand where the satellite sees dark green, grass where it sees light green, see js/scenery/scatter.js
  santa: 52.8, look: { out: [-1.1, -.27], home: [-1.12, -.25] }, star: 'lion',
  // what the notebook asks for. size: metres that count for framing. level: 1 easy .. 4 rare
  subjects: [
    ['lion', 'shore', 1.9, 2], ['elephant', 'shore', 3.4, 1], ['waterbuck', 'shore', 1.9, 1], ['buffalo', 'shore', 2.2, 1], ['zebra', 'shore', 2.2, 3], ['hippo', 'shore', 3, 2], ['crocodile', 'shore', 3, 2],
    ['yellow_billed_stork', 'birds', 1.1, 2], ['pink_backed_pelican', 'birds', 2.4, 3],
    ['lion_house', 'places', 12, 2], ['hippo_house', 'places', 14, 2], ['urema', 'places', 900, 1], ['floodplain', 'places', 700, 1], ['stork_trees', 'places', 110, 2], ['pungue', 'places', 600, 1], ['vinho', 'places', 420, 1], ['chitengo', 'places', 260, 1],
    ['santa', 'secret', 3, 3],
  ],
  dear: ['lion', 'elephant', 'waterbuck', 'hippo'], // the graphics card needs longest for these: they are drawn first, behind the title
  // the map and the pilot. id: its name and her lines in en.js and pt.js; at: where the pin goes (without it, the line itself); pass: the kilometre of each pass, - when she says nothing
  places: [
    { id: 'airfield', at: [-9100, 6565], pass: [-.3, 98] }, { id: 'woods', pass: [3] }, { id: 'lion_house', at: [-7051, -1241], pass: [7.6, 70.6] }, { id: 'plain', at: [-8800, -5200], pass: [13.4] }, { id: 'north', at: [-1000, -9900], pass: [22.6] }, { id: 'delta', at: [4600, -11300], pass: [29.4] }, { id: 'lake', at: [6000, -5000], pass: [38.4] }, { id: 'east', at: [12000, -3000], pass: [43] },
    { id: 'outlet', at: [11200, 2300], pass: [47.6] }, { id: 'hippo_house', at: [7779, -65], pass: [52.2] }, { id: 'storks', at: [5300, 760], pass: [55] }, { id: 'south', at: [1500, 900], pass: [59.4] }, { id: 'mountain', pass: [77.6] }, { id: 'pungue', at: [-10000, 8850], pass: [86] }, { id: 'vinho', at: [-10500, 10500], pass: [93.4] },
  ],
  hers: [5.4, 11.6, 17.4, 19.4, 25.4, 32, 35.4, 41, 45.6, 50, 57.4, 62.6, 66.4, 74.4, 81, 83.6, 90, 100.4], // what lies on her side, for when the photographer's own window has nothing: one line each in en.js and pt.js
  tracks: [], monkeys: [],
  herds: { // world metres: [x, z], how many at each picture quality
    lion: [[[-7051, -1241], [1, 5, 3], 'lions_house', [[-2.4, -1.7, 3.89, .7], [1.6, 1.9, 3.89, 2.4], [2.6, -2.3, 3.89, -.6], [-1.6, 2.5, 3.89, 1.5], [3.0, .3, 3.89, 1.0]]], [[-6748, -6383], [2, 0, 0], 'lions_brothers'], [[2412, -11084], [1, 4, 4], 'lions_north'], [[11517, -4936], [0, 4, 3], 'lions_east'], [[1670, 349], [1, 4, 3], 'lions_south']],
    waterbuck: [[[-7441, -2804], [26, 44, 64], 'feed'], [[-7065, -5061], [24, 40, 60], 'feed'], [[-5741, -7956], [24, 40, 56], 'feed'], [[-4115, -8516], [28, 48, 70], 'feed'], [[-1143, -9119], [26, 44, 64], 'feed'], [[867, -9689], [24, 40, 60], 'walk'], [[3956, -12039], [24, 40, 56], 'feed'], [[7669, -10326], [22, 36, 50], 'feed'], [[8238, -9266], [24, 40, 60], 'feed'], [[10621, -7073], [24, 40, 56], 'feed'], [[11072, -2827], [22, 36, 50], 'feed'], [[-1601, -1898], [20, 34, 48], 'feed'], [[-4171, -2317], [20, 34, 48], 'feed'], [[-9083, -1142], [24, 40, 56], 'feed']],
    buffalo: [[[-2649, -8680], [12, 20, 28], 'feed'], [[9213, -8123], [14, 22, 30], 'feed'], [[-11001, -223], [12, 20, 28], 'walk']],
    elephant: [[[-7254, 2947], [6, 8, 10], 'feed', 'elephants_wood'], [[11332, 2235], [7, 9, 11], [11225, 2181], 'elephants_drink'], [[-12418, 958], [6, 8, 10], 'walk', 'elephants_walk'], [[-8196, 9156], [6, 8, 9], 'feed', 'elephants_river']],
    zebra: [[[11127, -6325], [7, 9, 11], 'feed']],
    hippo: [[-6939, -3217, [5, 8, 11]], [-6782, -5205, [5, 8, 11]], [11260, -4023, [5, 8, 11]], [10615, -952, [5, 8, 11]], [11547, 1195, [5, 8, 11]], [9060, 1383, [5, 8, 11]], [1458, -836, [5, 8, 11]], [-1019, -2019, [5, 8, 11]], [-5910, -742, [5, 8, 11]], [7560, 420, [6, 9, 12], 'hippos_house']],
    crocodile: [[11555, 1489, [5, 7, 9]], [8598, 928, [4, 6, 8]], [7921, 543, [5, 7, 9]], [5086, 1591, [5, 7, 9]]],
  },
  fish: { turtles: [], dolphins: [], surf: [] },
  birds: { nogulls: true, plunges: [], plovers: [], pelicans: [[31, 520, 9, { y: 120 }], [50.6, 560, 11, { y: 130 }]], flamingos: [], gulls: [],
    passing: { yellow_billed_stork: [[24.2, 85, 34, 7], [45, 80, 36, 8], [57.8, 80, 34, 9], [65.4, 85, 36, 7]] }, // [km, metres right, metres below us, number]
    roosts: [[AT, 56, { kind: 'yellow_billed_stork', nests: NESTS }]] }, // on the nests of colony.js
};
