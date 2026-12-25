// Wimbe to Murrebue, at Pemba: round the big bay with its green cape, its mangroves and its harbour, past the point of Paquitequete and along the northern beaches to Wimbe and the lighthouse, down the lagoon behind the reef to Murrebue, and home over the land. Early on 24 December, near low water. Its words are in en.js and pt.js.
// Where things are is given along the line of flight: [kilometre, metres to the right of the aeroplane (- left), ...], or in world metres [x east, z south]. Land lies to the right on the way out; on the way home the lagoon does.
// Sources for the animals and the places: research/pemba.json. Where the animals, the kites and the boats are this morning is invented.
export default {
  origin: [660000, 8570000],          // UTM 37S, at the mouth of the bay
  lat: -13, hours: [6.4, 8.7, 1], morning: true, // the light at take-off, at landing, and how late it changes: on a clock in Mozambique, where the sun rises before five this far east
  title: 71.8,                        // the light behind the title
  plains: [[9000, 7500, 3600, 4300], [-7000, -3000, 5000, 8000], [3500, -6000, 2600, 5200], [6300, 19500, 1500, 9000]], // red earth between the houses, and dry woods: few palms there
  mangroves: [[-4800, 8500, 1500, 3600], [-500, 11600, 5200, 1900], [1600, -7300, 1500, 1700], [-7600, -2600, 1500, 1800]], // ellipses, as above: where dark green means mangroves
  city: [[4200, 4000, 4300, 2600], [9500, 7600, 3300, 4600], [6500, 11300, 1700, 4300]], // Pemba, and the red earth on the way to Murrebue: from afar the ground keeps the colours of the satellite
  santa: 84, look: { out: [-1.1, -.27], home: [-1.12, -.25] }, star: 'kite_surfer',
  // what the notebook asks for. size: metres that count for framing. level: 1 easy .. 4 rare
  subjects: [
    ['kite_surfer', 'people', 4, 2], ['dhow', 'people', 11, 1], ['gatherers', 'people', 12, 1], ['beach_morning', 'people', 12, 1],
    ['baobab', 'places', 16, 2], ['lagoon', 'places', 600, 1], ['wimbe', 'places', 520, 1], ['paquitequete', 'places', 420, 1], ['harbour', 'places', 260, 1], ['light_maunhane', 'places', 13, 3], ['light_ali', 'places', 9, 3], ['cape', 'places', 520, 1], ['mangroves', 'places', 560, 1],
    ['bottlenose_dolphin', 'ocean', 2.6, 1], ['humpback_dolphin', 'ocean', 2.5, 2], ['green_turtle', 'ocean', 1.4, 2],
    ['crab_plover', 'birds', .77, 3], ['lesser_crested_tern', 'birds', 1, 2],
    ['passing_boat', 'extra', 7, 1], ['santa', 'secret', 3, 3],
  ],
  dear: ['bottlenose_dolphin', 'humpback_dolphin', 'green_turtle'], // the graphics card needs longest for these: they are drawn first, behind the title
  // the map and the pilot. id: its name and her lines in en.js and pt.js; at: where the pin goes (without it, the line itself); pass: the kilometre of each pass, - when she says nothing
  places: [
    { id: 'airport', at: [5380, 6890], pass: [-.3] }, { id: 'mouth', at: [3600, -600], pass: [5.6] }, { id: 'bay', at: [-1500, 1500], pass: [12] }, { id: 'west', at: [-7000, 2500], pass: [21] }, { id: 'mangroves', at: [-4300, 9000], pass: [28] }, { id: 'harbour', at: [1212, 3819], pass: [38.6] }, { id: 'paquitequete', at: [500, 3100], pass: [42.4] },
    { id: 'north', at: [3300, 2000], pass: [47] }, { id: 'wimbe', at: [7900, 4300], pass: [51.4] }, { id: 'lighthouse', at: [12120, 4587], pass: [57.6] }, { id: 'reef', pass: [62.4] }, { id: 'murrebue', at: [8300, 15600], pass: [69] }, { id: 'pool', at: [9200, 16900], pass: [73.6] },
    { id: 'south', at: [9000, 24500], pass: [80] }, { id: 'baobabs', at: [7900, 20500], pass: [86.6] }, { id: 'again', at: [8250, 17800], pass: [91.4] }, { id: 'home', pass: [98.6] },
  ],
  hers: [2.4, 8.6, 15, 18, 24.6, 31.6, 35, 44.8, 54.4, 60, 65.8, 77, 83.4, 95], // what lies on her side, for when the photographer's own window has nothing but water: one line each in en.js and pt.js
  tracks: [], monkeys: [], herds: {},
  fish: {
    turtles: [{ km: 52.4, right: 330, kind: 'green_turtle', n: 2, bottom: 2.6 }, { km: 56.8, right: 330, kind: 'green_turtle', n: 2, bottom: 2.8 }, { km: 66, right: 330, kind: 'green_turtle', bottom: 2 }, { km: 77, right: 330, kind: 'green_turtle', bottom: 2.4 }],
    dolphins: [{ km: 6.6, right: 330, n: 26, calves: 2 }, { km: 44, right: 330, n: 30, calves: 2 }, { km: 55.6, right: -330, n: 24 }],
    surf: [{ km: 22.6, right: 330, out: 60, bottom: 3 }, { km: 33.6, right: 420, out: 60, bottom: 3 }],
  },
  birds: { plunges: [[10, 330, 16], [48, 330, 18], [78.6, 330, 18]], plovers: [[61.8, 260, 14], [69.4, 262, 16], [74.8, 380, 12]], pelicans: [], flamingos: [], passing: { lesser_crested_tern: [[46, 85, 40, 8], [67, 85, 40, 9]] }, gulls: [] },
};
