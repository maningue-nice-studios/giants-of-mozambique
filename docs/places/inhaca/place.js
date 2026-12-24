// Maputo to Inhaca: from the airport of the capital, down the Marginal and up to the bridge, along Katembe, round the plains of Maputo National Park, and out to the island, where we land. The morning of 24 December. Its words are in en.js and pt.js.
// Where things are is given along the line of flight: [kilometre, metres to the right of the aeroplane (- left), ...], or in world metres [x east, z south]. Land lies to the right nearly all the way.
// Sources for the animals and the places: research/inhaca.json. Where exactly the herds stand on this morning is invented; that they live on these plains is not.
export default {
  origin: [476000, 7110000],          // UTM 36S, in the middle of Maputo Bay
  lat: -26, hours: [6.0, 8.7, 1], morning: true, // the light at take-off, at landing, and how late it changes: an hour after sunrise to a quarter to nine, on a clock in Mozambique
  title: 6.3,                         // the light behind the title
  soft: true,                         // sand everywhere, no bedrock: no gullies and ledges are cut into the slopes, see js/world/bake.js
  city: [[-22000, -26500, 16500, 12200]], // Maputo and Matola, ellipses [x, z, half width, half height]: from afar the ground keeps the colours of the satellite, and the tall houses are always there, see js/scenery/skyline.js
  plains: [[4000, 28000, 19000, 21000]], // open country: umbrella trees and thickets, hardly a palm
  santa: 134.8, look: { out: [-1.1, -.27], home: [-1.12, -.25] }, star: 'elephant',
  // what the notebook asks for. size: metres that count for framing. level: 1 easy .. 4 rare
  subjects: [
    ['elephant', 'shore', 3.4, 2], ['hippo', 'shore', 3, 2], ['zebra', 'shore', 2.1, 1],
    ['dugong', 'ocean', 2.7, 4], ['humpback_dolphin', 'ocean', 2.5, 2], ['bottlenose_dolphin', 'ocean', 2.6, 1], ['green_turtle', 'ocean', 1.4, 2], ['loggerhead_turtle', 'ocean', 1.3, 2], ['leatherback_turtle', 'ocean', 2, 3],
    ['greater_flamingo', 'birds', 1.5, 2], ['pink_backed_pelican', 'birds', 2.4, 2], ['crab_plover', 'birds', .77, 3], ['lesser_crested_tern', 'birds', 1, 2],
    ['maputo', 'places', 900, 1], ['katembe_bridge', 'places', 680, 1], ['portuguese_island', 'places', 1100, 1], ['inhaca_light', 'places', 36, 2], ['santa_maria', 'places', 900, 1],
    ['dhow', 'people', 11, 1], ['beach_morning', 'people', 12, 1],
    ['passing_boat', 'extra', 7, 1], ['santa', 'secret', 3, 3],
  ],
  dear: ['elephant', 'zebra', 'hippo', 'bottlenose_dolphin', 'greater_flamingo'], // the graphics card needs longest for these: they are drawn first, behind the title
  // the map and the pilot. id: its name and her lines in en.js and pt.js; at: where the pin goes (without it, the line itself); pass: the kilometre of each pass, - when she says nothing
  places: [
    { id: 'airport', at: [-18650, -22900], pass: [-.3] }, { id: 'marginal', at: [-15400, -18750], pass: [12.6] }, { id: 'maputo', at: [-17800, -17300], pass: [17.4] }, { id: 'bridge', at: [-20288, -17260], pass: [20.4] }, { id: 'katembe', pass: [28.6] }, { id: 'river', at: [-7700, 6500], pass: [45.6] },
    { id: 'plains', pass: [64.4] }, { id: 'maundo', at: [12371, 33298], pass: [89.4] }, { id: 'grass', pass: [96.4] }, { id: 'machangulo', pass: [112] }, { id: 'inhaca', at: [16500, -12500], pass: [132.4] }, { id: 'portuguese', at: [14800, -17100], pass: [140.4] }, { id: 'banks', at: [17800, -18000], pass: [146.2] },
    { id: 'light', at: [22800, -16860], pass: [152.6] }, { id: 'nests', pass: [159.4] }, { id: 'gap', at: [19750, -5450], pass: [168.4] }, { id: 'strip', at: [16940, -14590], pass: [177] },
  ],
  hers: [10.2, 23.6, 36.4, 51.5, 59.6, 84, 104, 119.5, 127, 149.6, 164.4], // what lies on her side, for when the photographer's own window has nothing but water: one line each in en.js and pt.js
  // see js/life/savanna.js
  herds: {
    elephant: [[[1750, 22300], [6, 8, 9], 'walk', 'elephants_plain'], [[1600, 27900], [7, 9, 12], 'walk', 'elephants_marsh'], [[9250, 34950], [5, 6, 7], 'feed'], [[11415, 31850], [5, 6, 8], [11700, 31850], 'elephants_drink'], [[13050, 25600], [5, 7, 8], 'feed', 'elephants_grass']],
    zebra: [[[2350, 30900], [8, 11, 14], 'feed'], [[8650, 35500], [7, 9, 12], 'walk'], [[12650, 26500], [9, 12, 16], 'walk', 'zebras_lake'], [[12900, 23900], [7, 9, 11], 'feed']],
    hippo: [[11610, 31560, [7, 9, 12], 'hippos_maundo'], [11570, 32500, [5, 7, 8], 'hippos_maundo'], [13330, 28950, [5, 7, 9], 'hippos_zuali']],
  },
  fish: {
    dugongs: [{ km: 139.6, right: 380, n: 1, bottom: 1.4 }], // about ten are left in the whole bay
    turtles: [{ km: 141.4, right: 330, kind: 'green_turtle', n: 2, bottom: 3.4 }, { km: 144, right: 330, kind: 'green_turtle', bottom: 3.4 }, { km: 156.2, right: 330, kind: 'loggerhead_turtle', n: 2, bottom: 4 }, { km: 158.6, right: 340, kind: 'leatherback_turtle', bottom: 5 }, { km: 162.6, right: 300, kind: 'loggerhead_turtle', n: 2, bottom: 4 }, { km: 166.6, right: 320, kind: 'leatherback_turtle', bottom: 5 }],
    dolphins: [{ km: 130.6, right: 330, n: 14 }, { km: 153, right: 330, n: 26 }, { km: 160.6, right: 330, n: 20 }],
    surf: [{ km: 113, right: 770, out: 90, bottom: 2.6 }, { km: 135, right: 550, out: 90, bottom: 2.6 }, { km: 163.2, right: 495, out: 85, bottom: 2.6 }],
  },
  birds: {
    plunges: [[11.6, 330, 14], [34.4, 300, 14], [43.4, 300, 14], [114.6, 330, 14], [136.8, 330, 18], [148, 330, 20], [157.4, 300, 18], [167.6, 300, 18]],
    plovers: [[146.2, 920, 14], [149.6, 950, 10], [173, 305, 9]],
    pelicans: [[49, 330, 10, { y: 116, ax: 45, az: 35 }], [106.6, 280, 8, { y: 112, dir: -1, ax: 45, az: 35 }], [131.8, 300, 9, { y: 118, ax: 45, az: 35 }]],
    flamingos: [[145.4, 900, 150, { rx: 46, rz: 22, la: 85, lb: 110 }], [150.2, 950, 120, { rx: 40, rz: 18, la: 70, lb: 110 }], [174, 420, 120, { rx: 40, rz: 18, la: 70, lb: 110 }]],
    passing: { // [km, metres right, metres below us, number]
      lesser_crested_tern: [[32, 80, 44, 7], [122.6, 85, 40, 8], [155.4, 85, 40, 9]],
      pink_backed_pelican: [[53.4, 130, 38, 6], [109.4, 130, 38, 7]],
      greater_flamingo: [[41, 120, 50, 13], [138.2, 120, 46, 15]],
    },
    gulls: [[12.6, 420, 12], [19.6, 420, 12], [31, 330, 10], [47, 330, 12], [147.2, 600, 14], [152, 330, 12], [170.4, 330, 10]], // where they always hang about
  },
};
