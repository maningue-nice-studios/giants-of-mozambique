// Macaneta to Calanga: from a strip of grass behind the beach north along the Incomati and over its flood plain, past the lakes of Calanga to the green Lagoa Phati and the great dunes that stand in the water; home outside the surf the whole length of the beach, round the tip of the spit of Macaneta, up the mouth of the river past the pelicans and the mangrove island, and once round the bridge of Marracuene.
// Where things are is given along the line of flight: [kilometre, metres to the right of the aeroplane (- left), ...], or in world metres [x east, z south]. River, lakes, beach and mangroves lie to the right.
// Sources for the animals and the places: research/macaneta.json. On which bank the pelicans rest this afternoon is invented.
export default {
  origin: [488000, 7180000],          // UTM 36S, over the ocean east of Manhiça
  lat: -25.6, hours: [15.0, 17.5, 1], morning: false, // the light at take-off, at landing, and how late it changes: on a clock in Mozambique
  title: 172.2,                       // the light behind the title
  soft: true,                         // sand and river mud, no bedrock: no gullies and ledges are cut into the slopes, see js/world/bake.js
  muddy: true,                        // the Incomati is brown, and stays so
  plains: [[-21000, 1000, 13500, 27000], [-30000, -26000, 40000, 26000], [-16800, 37000, 900, 3200]], // the flood plain of the Incomati and the mangroves: hardly a palm
  santa: 118, look: { out: [-1.1, -.27], home: [-1.12, -.25] }, star: 'pink_backed_pelican',
  // what the notebook asks for. size: metres that count for framing. level: 1 easy .. 4 rare
  subjects: [
    ['pink_backed_pelican', 'birds', 2.4, 2], ['lesser_crested_tern', 'birds', 1, 2], ['cattle', 'shore', 2.1, 1],
    ['bottlenose_dolphin', 'ocean', 2.6, 1], ['humpback_dolphin', 'ocean', 2.5, 2],
    ['macaneta_bridge', 'places', 170, 1], ['incomati', 'places', 900, 1], ['black_lake', 'places', 1000, 1], ['lagoa_phati', 'places', 1300, 1], ['dune_lake', 'places', 700, 2], ['calanga_dunes', 'places', 900, 1], ['spit_tip', 'places', 600, 2], ['mangrove_island', 'places', 900, 1],
    ['kite_surfer', 'people', 14, 2], ['beach_morning', 'people', 12, 1],
    ['passing_boat', 'extra', 7, 1], ['santa', 'secret', 3, 3],
  ],
  dear: ['pink_backed_pelican', 'cattle', 'bottlenose_dolphin', 'lesser_crested_tern'], // the graphics card needs longest for these: they are drawn first, behind the title
  // the map and the pilot. id: its name and her lines in en.js and pt.js; at: where the pin goes (without it, the line itself); pass: the kilometre of each pass, - when she says nothing
  places: [
    { id: 'airfield', at: [-14145, 23160], pass: [-.3, 206.6] }, { id: 'river', at: [-16900, 13400], pass: [9.4] }, { id: 'plain', at: [-12300, 5200], pass: [23.4] }, { id: 'black_lake', at: [9500, -7000], pass: [48.6] }, { id: 'phati', at: [13500, -9000], pass: [53.6] }, { id: 'dune_lake', at: [21500, -14200], pass: [62] },
    { id: 'ocean', pass: [83] }, { id: 'dunes', at: [18600, -10900], pass: [94.4] }, { id: 'long_beach', pass: [112] }, { id: 'macaneta', at: [-14300, 29500], pass: [148.4] }, { id: 'spit', at: [-13200, 41200], pass: [161] },
    { id: 'pelicans', at: [-17800, 41750], pass: [170.6] }, { id: 'island', at: [-16700, 38000], pass: [175.4] }, { id: 'bridge', at: [-19850, 26250], pass: [186.4] }, { id: 'marracuene', at: [-20800, 25900], pass: [192.6] },
  ],
  hers: [4.4, 14.6, 19, 28.6, 34, 40, 44.6, 58.4, 67, 73, 79, 89, 101, 106.6, 124, 131, 138, 143.4, 154.6, 166, 181, 198.6], // what lies on her side, for when the photographer's own window has nothing but water: one line each in en.js and pt.js
  tracks: [], monkeys: [],
  herds: { // world metres: [x, z], how many at each picture quality
    elephant: [], zebra: [],
    cattle: [[[-17380, 13900], [9, 14, 18], 'feed'], [[-15250, 5750], [10, 16, 22], 'walk'], [[-9200, -1300], [9, 14, 18], 'feed'], [[-18850, 27050], [8, 12, 16], 'feed'], [[-19150, 24000], [10, 16, 22], 'feed']],
  },
  fish: {
    dolphins: [{ km: 86.6, right: 320, n: 18 }, { km: 104, right: 330, n: 24 }, { km: 133.6, right: 330, n: 18 }, { km: 157, right: 320, n: 14 }],
    surf: [{ km: 98, right: 510, out: 90, bottom: 2.6 }, { km: 128, right: 510, out: 90, bottom: 2.6 }],
  },
  birds: {
    plunges: [[163.4, 330, 18], [166.4, 330, 16]], plovers: [], flamingos: [],
    pelicans: [[56.4, 420, 9, { y: 118, ax: 45, az: 35 }], [169.6, 300, 10, { y: 114, ax: 45, az: 35 }], [183.4, 300, 9, { y: 118, dir: -1, ax: 45, az: 35 }]],
    // at rest: [x, z], how many, and the trees behind them [east, south, height, width]
    roosts: [[[-17800, 41750], 34, { along: 30 }], [[-17290, 37500], 36, { along: 24, trees: [[34, -18, 5.2, 6], [30, -4, 6.1, 7], [38, 10, 5.4, 6.4], [30, 24, 5.8, 6.6], [48, -10, 6.4, 7], [50, 18, 5.6, 6.2]] }], [[-19700, 27750], 20, { along: 22 }]],
    passing: { pink_backed_pelican: [[178.8, 130, 38, 7]] },
    gulls: [[150.4, 420, 10], [168, 330, 12]],
  },
};
