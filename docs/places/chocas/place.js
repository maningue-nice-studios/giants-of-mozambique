// Chocas Mar: from Matibane round the bay of Conducia, past the sandbanks to the cape, down the long beach, round Cabaceira Pequena and up the channel in the mangroves, out to the island of Sete Paus, then Cabaceira Grande with its church and palace, Mossuril and the salt pans, and down at Lumbo. The morning of 24 December, low water, the hour when the dhows come home. Its words are in en.js and pt.js.
// Where things are is given along the line of flight: [kilometre, metres to the right of the aeroplane (- left), ...], or in world metres [x east, z south]. Land lies to the right nearly all the way.
// Sources for the animals and the places: research/chocas.json. Where the animals and the boats are this morning is invented.
export default {
  origin: [684000, 8370000],          // UTM 37S, the same as the flight from Nacala
  lat: -14.95, hours: [8.7, 10.9, 1], morning: true, // the light at take-off, at landing, and how late it changes: on a clock in Mozambique, where the sun rises early this far east
  title: 37.2,                        // the light behind the title
  plains: [[-2500, 24000, 4300, 2300], [1000, 13000, 7000, 2600], [9200, 26900, 260, 520], [9080, 28906, 120, 160]], // fields, cashew and mango, few palms; and the scrub of the islets
  mangroves: [[4400, 27200, 1000, 1300], [5700, 28500, 1100, 700], [6150, 29600, 500, 1100], [2500, 27700, 1100, 800], [-1100, 21700, 1500, 800], [-7900, 24600, 1500, 1900], [-7300, 17600, 900, 1300], [-3700, 27200, 900, 700]], // ellipses, as above: where dark green means mangroves
  santa: 53.6, look: { out: [-1.12, -.27], home: [-1.12, -.27] }, star: 'dhows',
  // what the notebook asks for. size: metres that count for framing. level: 1 easy .. 4 rare
  subjects: [
    ['dhows', 'people', 95, 1], ['dhow', 'people', 11, 1], ['gatherers', 'people', 12, 1], ['beach_morning', 'people', 12, 1],
    ['church', 'places', 34, 3], ['palace', 'places', 30, 3], ['cabaceira', 'places', 420, 1], ['chocas', 'places', 480, 1], ['channel', 'places', 480, 1], ['sandbanks', 'places', 520, 1], ['spit', 'places', 420, 2], ['sete_paus', 'places', 420, 1], ['salt_pans', 'places', 420, 2],
    ['bottlenose_dolphin', 'ocean', 2.6, 1], ['humpback_dolphin', 'ocean', 2.5, 2], ['green_turtle', 'ocean', 1.4, 2], ['dugong', 'ocean', 2.7, 4],
    ['crab_plover', 'birds', .77, 3], ['lesser_crested_tern', 'birds', 1, 2],
    ['passing_boat', 'extra', 7, 1], ['santa', 'secret', 3, 3],
  ],
  dear: ['bottlenose_dolphin', 'humpback_dolphin', 'dugong', 'green_turtle'], // the graphics card needs longest for these: they are drawn first, behind the title
  // the map and the pilot. id: its name and her lines in en.js and pt.js; at: where the pin goes (without it, the line itself); pass: the kilometre of each pass, - when she says nothing
  places: [
    { id: 'airport', at: [3900, 13600], pass: [-.3] }, { id: 'conducia', at: [-2300, 18000], pass: [5] }, { id: 'spit', at: [-6350, 18700], pass: [11] }, { id: 'sandbanks', at: [600, 20800], pass: [17.4] }, { id: 'cape', at: [2950, 21850], pass: [21.8] }, { id: 'chocas', at: [2950, 23300], pass: [24] }, { id: 'carrusca', at: [3932, 25824], pass: [27] },
    { id: 'outer', at: [6700, 28600], pass: [31] }, { id: 'pequena', at: [4900, 28950], pass: [36.2] }, { id: 'channel', at: [3600, 27800], pass: [39.4] }, { id: 'sete_paus', at: [9200, 26900], pass: [46] }, { id: 'well', pass: [57] }, { id: 'grande', at: [2300, 26950], pass: [60.4] },
    { id: 'mossuril', at: [-5600, 25000], pass: [69] }, { id: 'salt', at: [-7300, 23900], pass: [73.4] }, { id: 'lumbo', at: [-4280, 32660], pass: [83] },
  ],
  hers: [2.6, 8, 14, 19.8, 29, 33.4, 43, 49.2, 51.6, 64, 66.4, 77, 80], // what lies on her side, for when the photographer's own window has nothing but water: one line each in en.js and pt.js
  tracks: [], monkeys: [], herds: {},
  fish: {
    dugongs: [{ km: 23.2, right: 350, n: 1, bottom: 2.6 }], // very rare here: one, over the sea grass before Chocas
    turtles: [{ km: 20, right: 330, kind: 'green_turtle', n: 1, bottom: 2.4 }, { km: 28.2, right: 330, kind: 'green_turtle', n: 2, bottom: 2.6 }, { km: 45.4, right: 330, kind: 'green_turtle', n: 2, bottom: 3.4 }, { km: 51.4, right: 420, kind: 'green_turtle', bottom: 3 }],
    dolphins: [{ km: 31.4, right: 330, n: 22, calves: 2 }, { km: 49.6, right: -330, n: 24 }, { km: 53, right: 330, n: 30, calves: 2 }],
    surf: [{ km: 8.6, right: 420, out: 60, bottom: 3 }, { km: 65.6, right: 330, out: 60, bottom: 3 }],
  },
  birds: { plunges: [[7, 330, 16], [30, 330, 18], [47.4, 330, 20]], plovers: [[20.9, 800, 14], [41, 330, 14], [61, 625, 12]], pelicans: [], flamingos: [], passing: { lesser_crested_tern: [[15.6, 85, 40, 8], [54.8, 85, 40, 9]] }, gulls: [] },
};
