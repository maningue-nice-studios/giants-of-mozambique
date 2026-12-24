// A city seen from the other side of the bay. The real houses of towns.js stand only near the aeroplane; behind them every tall or large building is a plain box, a little smaller than the house itself, so that the house covers it when it comes.
import * as THREE from 'three';
import { Builder, K, instances } from './landmarks/kit.js';
import { quality } from '../shared.js';
import { PLACE } from '../place.js';
const WALL = ['#d9d3c6', '#cfc6b4', '#c4bcae', '#e2ded4', '#b9b3a8', '#d5c3a6', '#c9ccca', '#bfae98', '#cdbcb0'], ROOF = ['#a59d90', '#8f8a82', '#b5ada0', '#9a6a55', '#a9adab'];
export async function skyline({ scene, camera, terrain }) {
  const b = await terrain.bytes('skyline.bin'), a = new Int16Array(b.buffer, b.byteOffset, b.byteLength >> 1), group = new THREE.Group(), cells = new Map(); group.name = 'skyline';
  for (let i = 0; i < a.length; i += 8) { const x = a[i] * 4, z = a[i + 1] * 4, h = a[i + 5] / 10, tall = h >= 13, k = (tall ? 't' : 'l') + Math.floor(x / 4096) + '_' + Math.floor(z / 4096), n = (i * 2654435761 >>> 0) / 4294967296, y = a[i + 6] / 10 - 3; if (PLACE.quarters?.some(([p, q, u, v]) => ((x - p) / u) ** 2 + ((z - q) / v) ** 2 < 1.6)) continue; /* an old town of low houses: seen from close by, and it needs no boxes */ if (!cells.has(k)) cells.set(k, []);
    cells.get(k).push({ x, y, z, ry: a[i + 4] / 1e4, sx: a[i + 2] / 10 * .94, sy: h + 2.4, sz: a[i + 3] / 10 * .94, a: WALL[n * WALL.length | 0], b: ROOF[n * 977 % 1 * ROOF.length | 0] }); }
  // one metre each way; the tall ones have rows of windows
  const box = rows => { const g = new Builder(3); g.set('#ffffff', K.gloss, .3, 1); g.box(0, 0, 0, 1, 1, 1, { top: false }); g.set('#ffffff', K.gloss, .3, 2); g.quad([-.5, 1, .5], [.5, 1, .5], [.5, 1, -.5], [-.5, 1, -.5]); g.set('#8d9496', K.gloss, .2); for (let i = 0; i < rows; i++) { const y = (i + .55) / (rows + .4), h = .42 / rows, e = .503; for (const [p, q] of [[[-.46, e], [.46, e]], [[.46, -e], [-.46, -e]], [[e, .46], [e, -.46]], [[-e, -.46], [-e, .46]]]) g.quad([p[0], y, p[1]], [q[0], y, q[1]], [q[0], y + h, q[1]], [p[0], y + h, p[1]]); } return g.geometry(); }, G = { t: box(9), l: box(0) }, M = [];
  for (const [k, list] of cells) { const m = instances(G[k[0]], list, { cast: false }); m.receiveShadow = false; group.add(m); const [i, j] = k.slice(1).split('_').map(Number); M.push([m, (i + .5) * 4096, (j + .5) * 4096]); }
  scene.add(group); const FAR = [12e3, 17e3, 22e3][quality.level];
  return () => { const p = camera.position; for (const [m, x, z] of M) m.visible = Math.hypot(x - p.x, z - p.z) < FAR; };
}
