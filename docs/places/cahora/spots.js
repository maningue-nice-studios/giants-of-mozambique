// Where things lie on the lake, in world metres [x east, z south]. The water, the shores and the islands are real; where a boat lies and which slope a baobab stands on is a guess.
export const RIGS = [[-7880, -4060, 3], [-12420, -3180, 2], [-17300, -3110, 3], [-22000, -2300, 2], [-26500, -3900, 2], [-29900, -2720, 3], [-18800, -2280, 3], [-9890, -3010, 2]]; // [x, z, how many]
export const BAOBABS = [ // [title, [[x, z, height, radius of the trunk], ...]]
  ['baobab_island', [[-20300, -2572, 17, 3], [-20245, -2602, 13, 2.1]]], ['baobab_shore', [[-24680, -3172, 16, 2.8]]], ['baobab_shore', [[-26850, -340, 18, 3.2], [-26800, -300, 14, 2.3], [-26920, -320, 12, 1.9]]], ['baobab_shore', [[-24380, 95, 16, 2.8], [-24325, 120, 13, 2]]], ['baobab_shore', [[-27885, -800, 17, 3], [-27940, -770, 13, 2.2]]], ['baobab_hill', [[-1100, 520, 16, 2.8], [-1050, 560, 12, 2]]],
];
