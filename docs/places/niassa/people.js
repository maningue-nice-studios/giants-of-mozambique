// The honey hunters of Niassa. A man calls, a small brown bird answers and flies ahead from tree to tree, and under the nest they light a bundle of wood and green leaves and lift it up to the bees. The tree itself is in sites.js.
// How they work: research/niassa.json. In which tree they stand this afternoon is invented. There is no shore near: `inland` tells the crowd to count its metres simply across.
import { HONEY } from './clear.js';
const PLAIN = { inland: true, sea: 1, s: 0 };
export function people({ strand, waver }) {
  const honey = S => { const r = S.r, B = S.B, any = a => a[r() * a.length | 0];
    S.star = S.put(2.6, 1.6, 'man', 'point', { yaw: S.yawAlong + Math.PI + .5 }); S.put(-2.4, 2.2, 'man', 'hips', { yaw: S.yawAlong - .4 }); S.put(4.6, -1.2, 'man', any(['stand2', 'arms']), { yaw: S.yawAlong + Math.PI }); S.put(-4.4, -1.4, 'boy', 'idle', { yaw: S.yawAlong });
    waver(S.put(6.4, 2.8, 'boy', 'idle'), 'wave2', 1500); waver(S.put(-6.2, 3.4, 'man', 'idle'), 'wave', 1500);
    for (const [u, s, c] of [[3.6, 3.2, '#8a6238'], [4.2, 3.6, '#a5794a'], [-3.6, 3.4, '#7a5a36']]) { const p = S.loc(u, s); B.cyl(.2, .24, .42, c, { at: [p[0], p[1] + .21, p[2]], n: 9, rough: 1 }); } // tins and bark buckets for the honey
    const a = S.loc(1.5, 3.4); B.tube([[a[0], a[1] + .05, a[2]], [a[0] + .8, a[1] + .16, a[2] + .3]], .03, '#8a6a45', { seg: 2 }); }; // an axe in the grass
  HONEY.forEach(([, , km, off], i) => strand('honey', 'honey_' + (i % 3), km, off, honey, { ...PLAIN, size: 9, reach: 2800 }));
}
