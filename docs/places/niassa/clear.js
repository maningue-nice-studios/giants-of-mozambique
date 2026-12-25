// Where the wood stands open: round the herds and the honey trees, so that they can be seen from the air. The other gaps are the dambos of the satellite picture, long wet meadows between the trees.
export const HERDS = { // world metres: [x, z], how many at each picture quality, what they do, title
  elephant: [[[-7485, 4902], [6, 8, 10], 'walk', 'elephants_wood'], [[4430, 12508], [6, 8, 10], [4520, 12572], 'elephants_drink'], [[7110, 7205], [7, 9, 11], [7230, 7295], 'elephants_drink'], [[13900, 3625], [7, 9, 12], [13995, 3625], 'elephants_drink'], [[18574, 7552], [6, 8, 9], 'feed', 'elephants_rocks'], [[13005, 7097], [6, 8, 10], 'walk', 'elephants_wood']],
  sable: [[[-13034, -6311], [10, 15, 20], 'feed', 'sable_domes'], [[-10261, 2140], [10, 15, 20], 'walk', 'sable_wood'], [[-4731, 7925], [10, 15, 20], 'feed', 'sable_wood'], [[9151, -3405], [10, 15, 20], 'feed', 'sable_wood']],
  wildebeest: [[[-12914, -5520], [12, 18, 24], 'feed'], [[-292, 12831], [12, 18, 24], 'feed'], [[12968, 1932], [12, 18, 24], 'feed']],
  zebra: [[[-9416, 3146], [7, 9, 12], 'feed'], [[15088, 11904], [8, 11, 14], 'feed']],
  wild_dog: [[[-12845, -3000], [8, 11, 14], 'feed', 'dogs_rest'], [[4660, 11380], [8, 11, 14], 'walk', 'dogs_run'], [[11327, -1281], [8, 11, 14], 'feed', 'dogs_rest']],
  buffalo: [[[4323, 12694], [14, 22, 30], 'feed'], [[17006, 11580], [14, 22, 30], 'feed'], [[7242, -4908], [14, 22, 30], 'walk']],
  waterbuck: [[[13055, 6409], [12, 18, 24], 'feed']],
  lion: [[[-1079, 11890], [1, 4, 3], 'lions_wood'], [[13082, 9021], [2, 3, 0], 'lions_rocks']],
};
export const HONEY = [[-13853, -12462, 20.2, 200], [-11683, 163, 33, 200], [-6493, 6025, 40.8, 290], [-2621, 10056, 46.4, 200], [800, 13490, 51.2, 200], [12093, -303, 99, 380], [6770, -5308, 106.2, 290], [-55, -7767, 113.4, 320]]; // the trees with a nest of bees: [x, z, the same place as kilometre and metres to the right]
const BANKS = [[5304, 10978], [5903, 9370], [7854, 6509], [9598, 5244]]; // where the crocodiles lie in the sun
const GAPS = [...BANKS.map(([x, z]) => [x, z, 70]), ...Object.entries(HERDS).flatMap(([k, l]) => l.map(([[x, z], , way]) => [x, z, k === 'lion' || k === 'wild_dog' ? 60 : way === 'walk' ? 105 : 85])), ...HONEY.map(([x, z]) => [x, z, 34])];
export const open = (x, z) => GAPS.some(g => (g[0] - x) ** 2 + (g[1] - z) ** 2 < g[2] * g[2]);
