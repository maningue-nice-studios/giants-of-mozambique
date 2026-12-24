// Ponta do Ouro to Santa Maria: from the sand strip of Ponta do Ouro north behind the dunes, along the black, the brown and the green lake of the national park; up the bay side of Machangulo with its mangroves; round Santa Maria through the narrow passage in front of Inhaca; home outside the surf, one green point after the other, to Ponta do Ouro, its lighthouse, and a turn over the border.
// Where things are is given along the line of flight: [kilometre, metres to the right of the aeroplane (- left), ...], or in world metres [x east, z south]. Lakes, mangroves and beach lie to the right.
// Sources for the animals and the places: research/ouro.json. Where the herds stand this morning is invented.
export default {
  origin: [488000, 7070000],          // UTM 36S, on the coast of the national park
  lat: -26.5, hours: [8.0, 10.4, 1], morning: true, // the light at take-off, at landing, and how late it changes: on a clock in Mozambique
  title: 172.6,                       // the light behind the title
  plains: [[-8500, -8000, 11500, 38000]], // the grass plains of the park: hardly a palm
  santa: 146, look: { out: [-1.1, -.27], home: [-1.12, -.25] }, star: 'bottlenose_dolphin',
  // what the notebook asks for. size: metres that count for framing. level: 1 easy .. 4 rare
  subjects: [
    ['bottlenose_dolphin', 'ocean', 2.6, 1], ['humpback_dolphin', 'ocean', 2.5, 2], ['loggerhead_turtle', 'ocean', 1.3, 2], ['leatherback_turtle', 'ocean', 2, 3],
    ['elephant', 'shore', 3.4, 1], ['hippo', 'shore', 3, 2], ['zebra', 'shore', 2.2, 1], ['turtle_tracks', 'shore', 20, 2],
    ['satine', 'places', 1000, 1], ['piti', 'places', 1300, 1], ['maundo', 'places', 1000, 1], ['bembe', 'places', 800, 1], ['machangulo_mangroves', 'places', 450, 1], ['santa_maria', 'places', 600, 1], ['milibangalala', 'places', 260, 1], ['ponta_do_ouro', 'places', 450, 1], ['ponta_light', 'places', 14, 3],
    ['surfer', 'people', 2.2, 2], ['beach_morning', 'people', 12, 1], ['dive_boat', 'people', 8, 1], ['dhow', 'people', 11, 1],
    ['passing_boat', 'extra', 7, 1], ['santa', 'secret', 3, 3],
  ],
  dear: ['bottlenose_dolphin', 'elephant', 'zebra', 'hippo', 'leatherback_turtle'], // the graphics card needs longest for these: they are drawn first, behind the title
  // the map and the pilot. id: its name and her lines in en.js and pt.js; at: where the pin goes (without it, the line itself); pass: the kilometre of each pass, - when she says nothing
  places: [
    { id: 'airfield', at: [-4110, 37440], pass: [-.3, 185.4] }, { id: 'satine', at: [-3300, 29300], pass: [6.6] }, { id: 'park', at: [-3555, 12981], pass: [23.6] }, { id: 'piti', at: [-600, 8900], pass: [28.4] }, { id: 'maundo', at: [400, -6900], pass: [43.6] }, { id: 'bembe', at: [500, -20900], pass: [57.6] },
    { id: 'machangulo', at: [600, -36000], pass: [68.6] }, { id: 'santa_maria', at: [7300, -44300], pass: [83.6] }, { id: 'ocean', pass: [92.4] }, { id: 'turtle_beach', pass: [103] }, { id: 'milibangalala', at: [4800, -4300], pass: [129] }, { id: 'mamoli', at: [2250, 24200], pass: [158] },
    { id: 'malongane', at: [1450, 33700], pass: [168] }, { id: 'ponta', at: [1400, 38900], pass: [173.4] }, { id: 'light', at: [880, 40590], pass: [177] }, { id: 'border', at: [-2500, 41417], pass: [181] },
  ],
  hers: [3.6, 14, 18.6, 36, 39.8, 50, 54, 64, 73, 78.6, 98, 109, 114.4, 119.6, 124.6, 136, 141, 150, 154, 163.4], // what lies on her side, for when the photographer's own window has nothing but water: one line each in en.js and pt.js
  // the crawls of the last nights, see js/life/tracks.js
  tracks: [{ km: 96.4, right: 590, kind: 'loggerhead_turtle' }, { km: 105, right: 590, kind: 'leatherback_turtle' }, { km: 105.5, right: 590, kind: 'loggerhead_turtle' }, { km: 111.8, right: 590, kind: 'loggerhead_turtle' }, { km: 122, right: 590, kind: 'loggerhead_turtle' }, { km: 134.4, right: 590, kind: 'leatherback_turtle' }, { km: 152, right: 590, kind: 'loggerhead_turtle' }],
  monkeys: [],
  herds: { // world metres: [x, z], how many at each picture quality
    elephant: [[[-2640, 11280], [6, 8, 10], 'feed'], [[-2230, 8560], [5, 7, 8], [-2060, 8660], 'elephants_drink'], [[-560, -10600], [6, 8, 9], 'walk']],
    zebra: [[[-1120, 2300], [9, 13, 16], 'feed'], [[-800, -3000], [8, 12, 15], 'walk'], [[-650, -16200], [9, 13, 16], 'feed']],
    hippo: [[-2620, 9980, [5, 7, 8], 'hippos_piti'], [-560, -7500, [5, 7, 9], 'hippos_maundo']],
  },
  fish: {
    turtles: [{ km: 99.4, right: 320, kind: 'loggerhead_turtle', n: 2, bottom: 5 }, { km: 107.4, right: 320, kind: 'leatherback_turtle', bottom: 5 }, { km: 116.6, right: 320, kind: 'loggerhead_turtle', n: 2, bottom: 5 }, { km: 138.4, right: 320, kind: 'leatherback_turtle', bottom: 5 }],
    dolphins: [{ km: 101, right: 330, n: 20, calves: 3 }, { km: 126.6, right: 330, n: 26, calves: 4 }, { km: 156.4, right: 320, n: 24, calves: 4 }, { km: 165.6, right: 300, n: 34, calves: 6 }, { km: 171.6, right: 290, n: 40, calves: 7 }],
    surf: [{ km: 113.4, right: 510, out: 90, bottom: 2.6 }, { km: 148, right: 510, out: 90, bottom: 2.6 }],
  },
  birds: { plunges: [], plovers: [], pelicans: [], flamingos: [], passing: {}, gulls: [] },
};
