// Where nothing is planted by chance: round the herds, the people, the falls, and on the swamp.
export const HERDS = { // world metres: [x, z], how many at each picture quality, what they do, title
  elephant: [[[2211, -9766], [6, 8, 10], 'feed', 'elephants_forest'], [[2209, -11786], [6, 8, 9], 'walk', 'elephants_forest'], [[1286, -14784], [6, 8, 10], 'feed', 'elephants_forest'], [[3604, -3904], [4, 5, 6], 'feed', 'elephants_fence']],
  eland: [[[-7054, -22053], [9, 14, 18], 'feed'], [[-13215, -21774], [9, 14, 18], 'walk'], [[-20653, -18423], [8, 12, 16], 'feed']],
  sable: [[[-9146, -22476], [10, 14, 18], 'feed'], [[-15119, -21082], [10, 14, 18], 'feed']],
  waterbuck: [[[-19025, -19777], [8, 12, 16], 'feed']],
};
export const PEOPLE = { hives: [[34, 300], [28.4, 400]], mats: [[131.8, 250]], camp: [[96, 450]], falls: [[103, 250], [100, 400]] }; // kilometres along the flight, metres to the right
const SPOTS = [[3157, -3852, 60], [4263, 1543, 60], [-15560, -2130, 45], [-13483, -8045, 45], [-14692, -6216, 45], [-19480, -7260, 90], [2227, 4163, 90], [-13620, -6880, 130], [-11090, 4910, 130], [-10950, 4930, 100]];
const GAPS = [...Object.values(HERDS).flatMap(l => l.map(([[x, z], , way]) => [x, z, way === 'walk' ? 105 : 85])), ...SPOTS];
const swamp = (x, z) => x > 1560 && x < 2560 && z > 3950 && z < 6100; // papyrus and grass, no trees: the flat green of the satellite picture
export const open = (x, z) => swamp(x, z) || GAPS.some(g => (g[0] - x) ** 2 + (g[1] - z) ** 2 < g[2] * g[2]);
