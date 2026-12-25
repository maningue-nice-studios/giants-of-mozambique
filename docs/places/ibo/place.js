// Ibo and the Quirimbas: out over the old lighthouse and the sandbank of Sao Goncalo, round Matemo, down the reef, over the sand where people walk to Quirimba at low water, round Quirimba and its small neighbours, home through the mangroves, and once and a half round the old town with its three forts. In the morning of 24 December, at low water. Its words are in en.js and pt.js.
// Where things are is given along the line of flight: [kilometre, metres to the right of the aeroplane (- left), ...], or in world metres [x east, z south].
// Sources for the animals and the places: research/ibo.json. Where the animals, the walkers and the boats are this morning is invented.
export default {
  origin: [672000, 8634000],          // UTM 37S, at the old town of Ibo
  lat: -12.35, hours: [6.9, 9.5, 1], morning: true, // the light at take-off, at landing, and how late it changes
  title: 98.6,                        // the light behind the title
  plains: [[1600, -900, 1500, 1500], [2500, -15200, 2300, 3600], [2600, 9200, 1500, 3000]], // open bush and gardens on the islands
  mangroves: [[-1200, 2200, 3600, 3400], [2600, 2600, 2600, 1500], [-240, -1250, 150, 260], [-6500, 7000, 4500, 2600], [1700, -2400, 900, 300]], // ellipses: where dark green means mangroves
  city: [[700, -1000, 700, 620]], // the old town
  santa: 73.4, look: { out: [1.08, -.3], home: [1.1, -.28] }, star: 'fort_star',
  // what the notebook asks for. size: metres that count for framing. level: 1 easy .. 4 rare
  subjects: [
    ['walkers', 'people', 14, 2], ['silversmith', 'people', 7, 3], ['dhow', 'people', 11, 1], ['gatherers', 'people', 12, 1], ['beach_morning', 'people', 12, 1],
    ['fort_star', 'places', 96, 2], ['fort_jose', 'places', 48, 2], ['fort_antonio', 'places', 18, 3], ['church_ibo', 'places', 28, 2], ['old_town', 'places', 330, 1], ['boatyard', 'places', 9, 3], ['light_mujaca', 'places', 16, 2], ['matemo', 'places', 620, 1], ['sandbank', 'places', 560, 1], ['quirimba', 'places', 620, 1], ['mangroves', 'places', 520, 1],
    ['dugong', 'ocean', 2.7, 4], ['humpback_dolphin', 'ocean', 2.5, 2], ['bottlenose_dolphin', 'ocean', 2.6, 1], ['green_turtle', 'ocean', 1.4, 2],
    ['crab_plover', 'birds', .77, 2], ['lesser_crested_tern', 'birds', 1, 2],
    ['passing_boat', 'extra', 7, 1], ['santa', 'secret', 3, 3],
  ],
  dear: ['bottlenose_dolphin', 'humpback_dolphin', 'green_turtle'], // the graphics card needs longest for these: they are drawn first, behind the title
  // the map and the pilot. id: its name and her lines in en.js and pt.js; at: where the pin goes (without it, the line itself); pass: the kilometre of each pass, - when she says nothing
  places: [
    { id: 'strip', at: [2220, -187], pass: [-.3] }, { id: 'mujaca', at: [4450, -2230], pass: [2.6] }, { id: 'goncalo', at: [1988, -7803], pass: [9] }, { id: 'matemo', at: [1200, -15200], pass: [16.4] }, { id: 'north', at: [900, -18300], pass: [24.6] }, { id: 'reef', pass: [34] },
    { id: 'crossing', at: [3600, 4200], pass: [49.6] }, { id: 'quirimba', at: [2438, 9201], pass: [55] }, { id: 'sengar', at: [5278, 14226], pass: [61.4] }, { id: 'quilaluia', at: [2195, 15713], pass: [66.8] }, { id: 'village', at: [1500, 6400], pass: [76.4] }, { id: 'mangroves', at: [-1700, 2600], pass: [82.4] },
    { id: 'town', at: [500, -900], pass: [91.4] }, { id: 'star', at: [10, -1495], pass: [93] }, { id: 'round', pass: [96] }, { id: 'again', at: [83, -818], pass: [98.4] }, { id: 'home', pass: [102.4] },
  ],
  hers: [5.6, 12.6, 20.4, 28.4, 37.6, 42.6, 46.6, 58.4, 64.4, 70.6, 73.8, 79.4, 86.4], // what lies on her side, for when the photographer's own window has nothing but water: one line each in en.js and pt.js
  tracks: [], monkeys: [], herds: {},
  fish: {
    dugongs: [{ km: 72.6, right: 340, n: 2, bottom: 2.8 }], // very rare here: two, over the sea grass west of Quirimba
    turtles: [{ km: 32.6, right: 330, kind: 'green_turtle', n: 2, bottom: 2.6 }, { km: 41.6, right: 330, kind: 'green_turtle', bottom: 3 }, { km: 56.6, right: 330, kind: 'green_turtle', n: 2, bottom: 2.4 }, { km: 66.2, right: 330, kind: 'green_turtle', bottom: 2.6 }],
    dolphins: [{ km: 6.6, right: 330, n: 26, calves: 2 }, { km: 38.4, right: 330, n: 24, calves: 2 }, { km: 70.6, right: 330, n: 22 }],
    surf: [{ km: 14, right: 340, out: 60, bottom: 3 }, { km: 87.8, right: 330, out: 60, bottom: 3 }],
  },
  birds: { plunges: [[7.4, 330, 16], [36, 330, 18], [69, 330, 18]], plovers: [[11, 900, 16], [47.4, 330, 14], [53, 330, 16]], pelicans: [], flamingos: [], passing: { lesser_crested_tern: [[12.2, 85, 40, 8], [44.6, 85, 40, 9]] }, gulls: [] },
};
