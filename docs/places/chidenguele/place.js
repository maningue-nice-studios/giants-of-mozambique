// Xai-Xai to Chidenguele: from the airport of Xai-Xai east behind the dunes, past one lake after another, to Chidenguele on its hill and the great lake of Nhambavale; home outside the surf, past the lighthouse of Boa Paz, the big white dunes and the reef of the beach of Xai-Xai; then in at the mouth of the Limpopo and up the river to the bridge and the town. The morning of 24 December. Its words are in en.js and pt.js.
// Where things are is given along the line of flight: [kilometre, metres to the right of the aeroplane (- left), ...], or in world metres [x east, z south]. Lakes, dunes, beach and river lie to the right.
// Sources for the animals and the places: research/chidenguele.json. Where the hippos lie this morning is invented.
export default {
  origin: [580000, 7236000],          // UTM 36S, between Chongoene and Xai-Xai
  lat: -25, hours: [7.3, 9.6, 1], morning: true, // the light at take-off, at landing, and how late it changes: on a clock in Mozambique
  title: 184.1,                       // the light behind the title
  soft: true,                         // sand and river mud, no bedrock: no gullies and ledges are cut into the slopes, see js/world/bake.js
  muddy: true,                        // the Limpopo is brown, and stays so
  plains: [[-20000, 6000, 15000, 11000], [-10000, 0, 7000, 9000]], // the green plain of the Limpopo: hardly a palm
  santa: 95, look: { out: [-1.1, -.27], home: [-1.12, -.25] }, star: 'hippo',
  // what the notebook asks for. size: metres that count for framing. level: 1 easy .. 4 rare
  subjects: [
    ['hippo', 'shore', 3, 2], ['cattle', 'shore', 2.1, 1], ['turtle_tracks', 'shore', 20, 2],
    ['bottlenose_dolphin', 'ocean', 2.6, 1], ['humpback_dolphin', 'ocean', 2.5, 2], ['loggerhead_turtle', 'ocean', 1.3, 2], ['leatherback_turtle', 'ocean', 2, 3],
    ['limpopo_bridge', 'places', 190, 1], ['limpopo', 'places', 900, 1], ['limpopo_fields', 'places', 700, 1], ['reef_pool', 'places', 460, 1], ['great_dunes', 'places', 900, 1], ['boa_paz_light', 'places', 12, 3], ['green_lake', 'places', 1100, 1], ['lake_string', 'places', 1200, 1], ['nhambavale', 'places', 1300, 1],
    ['shell_gatherers', 'people', 12, 2], ['beach_morning', 'people', 12, 1],
    ['passing_boat', 'extra', 7, 1], ['santa', 'secret', 3, 3],
  ],
  dear: ['hippo', 'cattle', 'bottlenose_dolphin', 'turtle_tracks', 'leatherback_turtle'], // the graphics card needs longest for these: they are drawn first, behind the title
  // the map and the pilot. id: its name and her lines in en.js and pt.js; at: where the pin goes (without it, the line itself); pass: the kilometre of each pass, - when she says nothing
  places: [
    { id: 'airfield', at: [-3946, -10700], pass: [-.3, 203] }, { id: 'red_land', pass: [8] }, { id: 'green_lake', at: [5200, 7200], pass: [19.6] }, { id: 'lakes', at: [16800, 1300], pass: [32] }, { id: 'chidenguele', at: [39300, -7800], pass: [55.6] }, { id: 'nhambavale', at: [45500, -8300], pass: [63] },
    { id: 'ocean', pass: [74.4] }, { id: 'light', at: [38104, -2576], pass: [79.4] }, { id: 'great_dunes', at: [20000, 4200], pass: [98.6] }, { id: 'chongoene', at: [-2450, 12800], pass: [122.8] }, { id: 'reef', at: [-6100, 14300], pass: [127] },
    { id: 'mouth', at: [-28700, 23800], pass: [150.8] }, { id: 'river', at: [-29500, 14900], pass: [160.6] }, { id: 'plain', at: [-23400, 7900], pass: [173.4] }, { id: 'bridge', at: [-16259, 4070], pass: [181.4] }, { id: 'town', at: [-15300, 5900], pass: [186.6] },
  ],
  hers: [4.6, 14, 25.6, 38, 45, 50, 69, 86, 91.6, 106, 112.6, 118, 135, 143, 168, 177.4, 192, 198], // what lies on her side, for when the photographer's own window has nothing but water: one line each in en.js and pt.js
  // the crawls of the last nights, see js/life/tracks.js
  tracks: [{ km: 88.4, right: 590, kind: 'loggerhead_turtle' }, { km: 93, right: 590, kind: 'leatherback_turtle' }, { km: 107.4, right: 590, kind: 'loggerhead_turtle' }, { km: 114.2, right: 590, kind: 'loggerhead_turtle' }, { km: 139.6, right: 590, kind: 'leatherback_turtle' }],
  monkeys: [],
  herds: { // world metres: [x, z], how many at each picture quality
    elephant: [], zebra: [],
    cattle: [[[-30189, 17667], [9, 14, 18], 'feed'], [[-26260, 9564], [10, 16, 22], 'feed'], [[-22427, 6639], [8, 12, 16], 'walk'], [[-10138, 6003], [9, 14, 18], 'feed'], [[-8072, 3709], [10, 16, 22], 'feed']],
    hippo: [[-29488, 13712, [4, 6, 6], 'hippos_bend'], [-18928, 4144, [4, 5, 5], 'hippos_bank'], [-17136, 4100, [4, 5, 6], 'hippos_bridge'], [-15792, 4144, [4, 5, 5], 'hippos_town']],
  },
  fish: {
    turtles: [{ km: 87, right: 320, kind: 'loggerhead_turtle', n: 2, bottom: 5 }, { km: 94.4, right: 320, kind: 'leatherback_turtle', bottom: 5 }, { km: 109.4, right: 320, kind: 'loggerhead_turtle', n: 2, bottom: 5 }, { km: 134, right: 320, kind: 'leatherback_turtle', bottom: 5 }],
    dolphins: [{ km: 76.8, right: 260, n: 16 }, { km: 90.2, right: 330, n: 24 }, { km: 111, right: 330, n: 18 }, { km: 137, right: 330, n: 16 }],
    surf: [{ km: 104, right: 510, out: 90, bottom: 2.6 }, { km: 116.6, right: 510, out: 90, bottom: 2.6 }, { km: 141.6, right: 510, out: 90, bottom: 2.6 }],
  },
  birds: { plunges: [], plovers: [], pelicans: [], flamingos: [], passing: {}, gulls: [] },
};
