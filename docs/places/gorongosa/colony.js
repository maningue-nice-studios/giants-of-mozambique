// The trees of the waterbird colony on the south shore of Lake Urema, and the nests in them: sites.js builds them, place.js puts the storks on them.
// The colony is real (1,040 nests in 127 trees, April 2025, research/gorongosa.json). Which trees they are, and that these are twenty or so, is a guess.
import { rng } from '../../js/shared.js';
export const AT = [5300, 760];
// metres east and south of AT, height above the lake, width of the crown: all of them standing in the shallows
export const COLONY = [[52,37,7.3,7.0],[-16,-55,5.7,9.5],[26,-32,7.0,9.4],[-18,-1,7.9,6.2],[9,-27,8.6,6.2],[-46,47,8.6,6.1],[1,-8,6.2,7.1],[-60,24,7.1,8.8],[-45,-22,8.3,7.8],[-22,54,6.9,9.3],[-47,17,5.9,8.4],[-19,36,6.8,8.5],[-31,-12,5.5,7.5],[72,-21,9.0,6.7],[-41,-1,7.4,6.4],[66,-2,7.1,8.3],[0,23,7.9,6.0],[-14,22,8.2,9.3],[-1,-54,5.7,7.9],[-23,-39,5.5,6.2],[-30,15,7.3,6.4],[-13,-14,7.9,8.8]];
const R = rng(71), TAU = Math.PI * 2;
// each tree: [x, z, h, r, twigs], a twig is [x, y, z] of its tip, y above the lake; every other one carries a nest
export const TREES = COLONY.map(([x, z, h, r]) => [x, z, h, r, Array.from({ length: 16 }, (_, i) => { const low = i % 4 === 3, a = i * 2.4 + R() * .6, d = r * (i < 3 ? .10 + .06 * R() : low ? .44 + .08 * R() : .24 + .22 * R()); return [x + Math.sin(a) * d, h * (low ? .68 : 1.02 - .42 * (d / r) ** 1.5) - .5 * R(), z + Math.cos(a) * d]; })]);
export const NESTS = TREES.flatMap(t => t[4].filter((_, i) => i % 2 === 0));
