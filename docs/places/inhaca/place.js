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
  santa: 141.5, look: { out: [-1.1, -.27], home: [-1.12, -.25] }, star: 'elephant',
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
    { id: 'airport', at: [-18650, -22900], pass: [-.3] }, { id: 'marginal', at: [-15400, -18750], pass: [12.6] }, { id: 'maputo', at: [-17800, -17300], pass: [17.4] }, { id: 'bridge', at: [-20288, -17260], pass: [20.9] }, { id: 'katembe', pass: [35.3] }, { id: 'river', at: [-7700, 6500], pass: [52.3] },
    { id: 'plains', pass: [71.1] }, { id: 'maundo', at: [12371, 33298], pass: [96.1] }, { id: 'grass', pass: [103.1] }, { id: 'machangulo', pass: [118.7] }, { id: 'inhaca', at: [16500, -12500], pass: [139.1] }, { id: 'portuguese', at: [14800, -17100], pass: [147.1] }, { id: 'banks', at: [17800, -18000], pass: [152.9] },
    { id: 'light', at: [22800, -16860], pass: [159.3] }, { id: 'nests', pass: [166.1] }, { id: 'gap', at: [19750, -5450], pass: [175.1] }, { id: 'strip', at: [16940, -14590], pass: [183.7] },
  ],
  hers: [10.2, 30.4, 43.1, 58.2, 66.3, 90.7, 110.7, 126.2, 133.7, 156.3, 171.1], // what lies on her side, for when the photographer's own window has nothing but water: one line each in en.js and pt.js
  // see js/life/savanna.js
  herds: {
    elephant: [[[1750, 22300], [6, 8, 9], 'walk', 'elephants_plain'], [[1600, 27900], [7, 9, 12], 'walk', 'elephants_marsh'], [[9250, 34950], [5, 6, 7], 'feed'], [[11415, 31850], [5, 6, 8], [11700, 31850], 'elephants_drink'], [[13050, 25600], [5, 7, 8], 'feed', 'elephants_grass']],
    zebra: [[[2350, 30900], [8, 11, 14], 'feed'], [[8650, 35500], [7, 9, 12], 'walk'], [[12650, 26500], [9, 12, 16], 'walk', 'zebras_lake'], [[12900, 23900], [7, 9, 11], 'feed']],
    hippo: [[11610, 31560, [7, 9, 12], 'hippos_maundo'], [11570, 32500, [5, 7, 8], 'hippos_maundo'], [13330, 28950, [5, 7, 9], 'hippos_zuali']],
  },
  fish: {
    dugongs: [{ km: 146.3, right: 380, n: 1, bottom: 1.4 }], // about ten are left in the whole bay
    turtles: [{ km: 148.1, right: 330, kind: 'green_turtle', n: 2, bottom: 3.4 }, { km: 150.7, right: 330, kind: 'green_turtle', bottom: 3.4 }, { km: 162.9, right: 330, kind: 'loggerhead_turtle', n: 2, bottom: 4 }, { km: 165.3, right: 340, kind: 'leatherback_turtle', bottom: 5 }, { km: 169.3, right: 300, kind: 'loggerhead_turtle', n: 2, bottom: 4 }, { km: 173.3, right: 320, kind: 'leatherback_turtle', bottom: 5 }],
    dolphins: [{ km: 137.3, right: 330, n: 14 }, { km: 159.7, right: 330, n: 26 }, { km: 167.3, right: 330, n: 20 }],
    surf: [{ km: 119.7, right: 770, out: 90, bottom: 2.6 }, { km: 141.7, right: 550, out: 90, bottom: 2.6 }, { km: 169.9, right: 495, out: 85, bottom: 2.6 }],
  },
  birds: {
    plunges: [[11.6, 330, 14], [41.1, 300, 14], [50.1, 300, 14], [121.3, 330, 14], [143.5, 330, 18], [154.7, 330, 20], [164.1, 300, 18], [174.3, 300, 18]],
    plovers: [[152.9, 920, 14], [156.3, 950, 10], [179.7, 305, 9]],
    pelicans: [[55.7, 330, 10, { y: 116, ax: 45, az: 35 }], [113.3, 280, 8, { y: 112, dir: -1, ax: 45, az: 35 }], [138.5, 300, 9, { y: 118, ax: 45, az: 35 }]],
    flamingos: [[152.1, 900, 150, { rx: 46, rz: 22, la: 85, lb: 110 }], [156.9, 950, 120, { rx: 40, rz: 18, la: 70, lb: 110 }], [180.7, 420, 120, { rx: 40, rz: 18, la: 70, lb: 110 }]],
    passing: { // [km, metres right, metres below us, number]
      lesser_crested_tern: [[38.7, 80, 44, 7], [129.3, 85, 40, 8], [162.1, 85, 40, 9]],
      pink_backed_pelican: [[60.1, 130, 38, 6], [116.1, 130, 38, 7]],
      greater_flamingo: [[47.7, 120, 50, 13], [144.9, 120, 46, 15]],
    },
    gulls: [[12.6, 420, 12], [19.6, 420, 12], [37.7, 330, 10], [53.7, 330, 12], [153.9, 600, 14], [158.7, 330, 12], [177.1, 330, 10]], // where they always hang about
  },
};
