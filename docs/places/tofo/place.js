// The Tofo flight: Inhambane, Tofo, Barra and the bay, on the afternoon of 24 December, or in August with the humpback whales. Its words are in en.js and pt.js.
// Where things are is given along the line of flight: [kilometre, metres to the right of the aeroplane (- left), ...]. The coast is followed twice, once from just inside the beach and once from outside the surf.
import { SEASON } from '../../js/shared.js';
export default {
  origin: [750000, 7360000],          // UTM 36S, just west of Tofo
  lat: -23.85, hours: [7.9, 5.42, 1.4], // the light at take-off, at landing, and how late it changes: mid-afternoon to just before sunset, see js/render/palette.js
  title: 6.6,                         // the light behind the title
  seasons: true, oldTown: [-1e9, -5500, -500, 6500], santa: 20.9, look: { out: [-1.05, -.35], home: [-1.22, -.23] },
  // what the notebook asks for. size: metres that count for framing. level: 1 easy .. 4 rare. winter: only from June to October. Sources: research/tofo-wildlife.json
  subjects: [
    ['whale_shark', 'ocean', 7, 1], ['manta_ray', 'ocean', 4.5, 2], ['green_turtle', 'ocean', 1.4, 2], ['loggerhead_turtle', 'ocean', 1.3, 3], ['leatherback_turtle', 'ocean', 2, 4], ['bottlenose_dolphin', 'ocean', 2.6, 1], ['humpback_dolphin', 'ocean', 2.5, 3], ['smalleye_stingray', 'ocean', 2.4, 4], ['humpback_whale', 'ocean', 13, 2, 'winter'],
    ['beach_horse', 'shore', 2.3, 2], ['vervet_monkey', 'shore', .65, 3],
    ['greater_flamingo', 'birds', 1.5, 2], ['pink_backed_pelican', 'birds', 2.4, 2], ['crab_plover', 'birds', .77, 4], ['lesser_crested_tern', 'birds', 1, 2],
    ['tofo_beach', 'places', 260, 1], ['barra_light', 'places', 24, 1], ['barra_banks', 'places', 700, 1], ['pig_island', 'places', 900, 1], ['inhambane_pier', 'places', 120, 2],
    ['surfer', 'people', 2.2, 2], ['beach_morning', 'people', 12, 1], ['dive_boat', 'people', 8, 1], ['dhow', 'people', 11, 1],
    ['passing_boat', 'extra', 7, 1], ...(SEASON.winter ? [] : [['santa', 'secret', 3, 3]]),
  ],
  dear: ['whale_shark', 'manta_ray', 'bottlenose_dolphin', 'vervet_monkey', 'beach_horse'], // the graphics card needs longest for these: they are drawn first, behind the title
  // the map and the pilot. id: its name and her lines in en.js and pt.js; at: where the pin goes (without it, the line itself); pass: the kilometre of each pass, - when she says nothing
  places: [
    { id: 'airport', at: [-4745, 2644], pass: [-.3, 105.2] }, { id: 'palms', pass: [7.6] }, { id: 'south', pass: [15.2] }, { id: 'tofinho', at: [9995, 1736], pass: [18.2, 47.7] }, { id: 'tofo', at: [9409, 284], pass: [20.1, 45.6] }, { id: 'long_beach', pass: [23.2] },
    { id: 'light', at: [8575, -6345], pass: [26.6, 38.6] }, { id: 'barra', pass: [28.8] }, { id: 'banks', pass: [31] }, { id: 'rocha', pass: [54.6] }, { id: 'guinjata', pass: [64] }, { id: 'dunes', pass: [70] }, { id: 'bay', pass: [87.4] }, { id: 'pig', at: [-2600, -6420], pass: [94] }, { id: 'inhambane', at: [-7685, 1590], pass: [101.4] },
  ],
  hers: [12.2, 22, 35.5, 42, 51, 59, 90.5, 97.5], // what lies on her side, for when the photographer's own window has nothing but water: one line each in en.js and pt.js
  monkeys: [[9482, 420, [9, 14, 18], 'monkeys_tofo'], [8430, -4309, [7, 10, 14]], [5119, -7041, [7, 10, 13]]], // world metres, how many at each picture quality
  horses: [[22.75, 75, [4, 5, 6]], [30.1, 215, [4, 5, 6], 'horses_barra']],
  fish: {
    whale_sharks: [{ km: 16.4, right: 330 }, { km: 23.6, right: 400, n: 3 }, { km: 35.2, right: -210, n: 2 }, { km: 49.4, right: 190, size: 1.15 }, { km: 58.5, right: -200, n: 2 }],
    mantas: [{ km: 18.3, right: 380, n: 3 }, { km: 38.6, right: -230, n: 4 }, { km: 53.2, right: 170, n: 5 }, { km: 61.6, right: 230, n: 3 }],
    turtles: [{ km: 20.0, right: 330, kind: 'green_turtle', n: 2 }, { km: 26.6, right: 300, kind: 'loggerhead_turtle' }, { km: 41.6, right: 330, kind: 'loggerhead_turtle', n: 2 }, { km: 47.2, right: 300, kind: 'green_turtle', n: 2 }, { km: 56.4, right: 190, kind: 'green_turtle' }, { km: 63.4, right: -170, kind: 'leatherback_turtle' }],
    dolphins: [{ km: 21.9, right: 390, n: 26 }, { km: 44.0, right: 210, n: 34 }, { km: 60.2, right: -240, n: 24 }],
    surf: [{ km: 25.2, right: 230, out: 85, bottom: 2.6 }, { km: 51.4, right: 520, out: 85, bottom: 2.6 }],
    rays: [{ km: 55.2, right: 210, n: 2, r: 15, bottom: 2.6 }],
  },
  birds: {
    plunges: [[21.4, 330, 22], [26.3, 640, 14], [36.6, 240, 20], [43.2, 250, 22], [52.4, 230, 16], [60.8, 240, 18]],
    // the sandy inner shore of the Barra spit, the islands and the shore of the bay
    plovers: [[31.55, -330, 9], [94.15, -235, 12], [100.1, 330, 8]],
    pelicans: [[29.7, -240, 12, { y: 112, ax: 45, az: 35 }], [88.6, 250, 14, { y: 108, dir: -1, ax: 45, az: 35 }], [98.1, -260, 9, { y: 130, ax: 45, az: 35 }]],
    flamingos: [[89.5, -230, 130, { rx: 46, rz: 24, la: 85, lb: 110 }], [92.5, 210, 170, { rx: 46, rz: 24, la: 85, lb: 110 }], [97.2, 230, 60, { rx: 30, rz: 14, la: 60, lb: 110 }]],
    passing: { // [km, metres right, metres below us, number]
      lesser_crested_tern: [[24.2, 80, 44, 7], [41.2, 85, 40, 9], [57.5, 85, 40, 8]],
      pink_backed_pelican: [[28.9, -140, 38, 8], [87.4, 140, 40, 9]],
      greater_flamingo: [[90.8, 120, 50, 15], [95.6, 120, 46, 11]],
    },
    gulls: [[20.6, 190, 14], [23.4, 120, 9], [28.3, 180, 12], [31.6, 160, 14], [47.6, 560, 10], [86.6, -40, 8], [103.4, 320, 12]], // where they always hang about
  },
};
