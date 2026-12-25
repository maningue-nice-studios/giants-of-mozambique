// The tea round Gurúè as the game grows it: every field of the map is laid on the ground as one low green table with its rows, and nothing else stands in it. Between the rows people walk; which field is plucked today is invented.
import { TEA, NUTS } from './tea.js';
import { K } from '../../js/scenery/landmarks/kit.js';
import { ShapeUtils, Vector2 } from 'three';
const { hypot, floor, ceil, max, min, abs, sin, cos, atan2 } = Math, CELL = 512, STEP = 12, HIGH = .8;
const pairs = f => Array.from({ length: f.length / 2 }, (_, i) => [f[i * 2], f[i * 2 + 1]]);
const field = (f, i) => { const p = pairs(f); let best = 0, dir = 0; p.forEach((a, k) => { const b = p[(k + 1) % p.length], l = hypot(b[0] - a[0], b[1] - a[1]); if (l > best) { best = l; dir = atan2(b[0] - a[0], b[1] - a[1]); } }); const X = p.map(q => q[0]), Z = p.map(q => q[1]); return { p, i, dir, x0: min(...X), x1: max(...X), z0: min(...Z), z1: max(...Z) }; };
const tea = TEA.map(field), nuts = NUTS.map(field);
const index = list => { const m = new Map(); for (const f of list) for (let j = floor(f.z0 / CELL); j <= floor(f.z1 / CELL); j++) for (let i = floor(f.x0 / CELL); i <= floor(f.x1 / CELL); i++) { const k = i + '_' + j; m.has(k) ? m.get(k).push(f) : m.set(k, [f]); } return m; };
const inside = (p, x, z) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > z !== p[j][1] > z && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
const finder = list => { const m = index(list); return (x, z) => !!m.get(floor(x / CELL) + '_' + floor(z / CELL))?.some(f => x > f.x0 && x < f.x1 && z > f.z0 && z < f.z1 && inside(f.p, x, z)); };
const planted = finder(tea), orchard = finder(nuts);
export const CLEAR = [[-2649, -4318, 55], [-2767, -5440, 55], [-1113, -8267, 55], [-395, -9119, 55], [4966, -10411, 55], [10193, -2569, 55], [357, -9246, 110], [5716, -10555, 110], [8035, -4010, 110], [9679, -3474, 140]]; // [x, z, radius]: potato fields and pastures, without the trees
export const inTea = (x, z) => planted(x, z) || orchard(x, z) || CLEAR.some(c => (c[0] - x) ** 2 + (c[1] - z) ** 2 < c[2] * c[2]);

// what is left of a polygon on one side of a line: side(p) >= 0 stays
const cut = (P, side) => { const o = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], u = side(a), v = side(b); if (u >= 0) o.push(a); if (u >= 0 !== v >= 0) { const t = u / (u - v); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } return o; };
const GREENS = ['#66843a', '#6f8c3e', '#5e7f3b', '#768f42'];
function* grow(b, f, H, X, Z) { // one field; X, Z: the middle of its site
  const c = cos(f.dir), s = sin(f.dir), across = f.dir, uv = (x, z) => [x * cos(across) - z * sin(across), x * sin(across) + z * cos(across)], top = (x, z) => H(x - X, z - Z) + HIGH, slope = (x, z) => { const nx = top(x - 3, z) - top(x + 3, z), nz = top(x, z - 3) - top(x, z + 3), l = hypot(nx, 6, nz); return [nx / l, 6 / l, nz / l]; };
  b.set(GREENS[f.i % 4], K.tea, (f.i * .618) % 1); const seen = new Map(), at = (x, z) => { const k = x.toFixed(1) + '_' + z.toFixed(1); let i = seen.get(k); if (i === undefined) { const [u, v] = uv(x, z); seen.set(k, i = b.vert([x - X, top(x, z), z - Z], slope(x, z), u, v)); } return i; };
  for (let j = floor(f.z0 / STEP); j * STEP < f.z1; j++) { const row = cut(cut(f.p, p => p[1] - j * STEP), p => (j + 1) * STEP - p[1]); if (row.length < 3) continue;
    for (let i = floor(min(...row.map(p => p[0])) / STEP), e = max(...row.map(p => p[0])); i * STEP < e; i++) { const q = cut(cut(row, p => p[0] - i * STEP), p => (i + 1) * STEP - p[0]).filter((p, k, a) => { const n = a[(k + 1) % a.length]; return hypot(p[0] - n[0], p[1] - n[1]) > .05; }); if (q.length < 3) continue; const t = q.length === 3 ? [[0, 1, 2]] : ShapeUtils.triangulateShape(q.map(p => new Vector2(p[0], p[1])), []), id = q.map(p => at(p[0], p[1])); for (const [A, B, C] of t) (q[B][1] - q[A][1]) * (q[C][0] - q[A][0]) - (q[B][0] - q[A][0]) * (q[C][1] - q[A][1]) > 0 ? b.I.push(id[A], id[B], id[C]) : b.I.push(id[A], id[C], id[B]); } if (j % 3 === 0) yield; }
  b.set('#587a33', K.leaf, .5); f.p.forEach((p, k) => { const q = f.p[(k + 1) % f.p.length], n = max(1, ceil(hypot(q[0] - p[0], q[1] - p[1]) / STEP)); for (let i = 0; i < n; i++) { const A = [p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n], B = [p[0] + (q[0] - p[0]) * (i + 1) / n, p[1] + (q[1] - p[1]) * (i + 1) / n], y0 = top(...A), y1 = top(...B); b.quad([A[0] - X, y0 - HIGH - .4, A[1] - Z], [B[0] - X, y1 - HIGH - .4, B[1] - Z], [B[0] - X, y1, B[1] - Z], [A[0] - X, y0, A[1] - Z], { ka: .9 }); } }); yield;
}
const SIZE = 1536, sites = new Map(); for (const f of tea) { const i = floor((f.x0 + f.x1) / 2 / SIZE), j = floor((f.z0 + f.z1) / 2 / SIZE), k = i + '_' + j; sites.has(k) || sites.set(k, { i, j, f: [] }); sites.get(k).f.push(f); }
export const FIELDS = [...sites.values()].map(({ i, j, f }) => { const x0 = min(...f.map(q => q.x0)), x1 = max(...f.map(q => q.x1)), z0 = min(...f.map(q => q.z0)), z1 = max(...f.map(q => q.z1)), X = Math.round((x0 + x1) / 2), Z = Math.round((z0 + z1) / 2); return { name: `tea_${i}_${j}`, xz: [X, Z], r: max(x1 - x0, z1 - z0) / 2 + 20, far: 6500, flat: true, *build(S) { S.b.bias = 1.2; for (const q of f) yield* grow(S.b, q, S.H, X, Z); } }; });

// the macadamia of Murrimo: the crowns of a row have grown together into one long hedge
const ROW = 9, TREE = 7;
function* rows(b, f, H, X, Z) {
  const c = cos(f.dir), s = sin(f.dir), Q = f.p.map(([x, z]) => [x * s + z * c, x * c - z * s]), n = Q.length, wob = (a, k) => { const v = sin(a * 12.9898 + k * 78.233) * 43758.5453; return v - floor(v); }; // Q: along the row, across the rows
  b.set('#3d5a2b', K.leaf, .5);
  for (let r = ceil(min(...Q.map(q => q[1])) / ROW), e = max(...Q.map(q => q[1])); r * ROW < e; r++) { const v = r * ROW, hits = []; for (let i = 0; i < n; i++) { const a = Q[i], d = Q[(i + 1) % n]; if (a[1] > v !== d[1] > v) hits.push(a[0] + (d[0] - a[0]) * (v - a[1]) / (d[1] - a[1])); } hits.sort((a, d) => a - d);
    for (let h = 0; h + 1 < hits.length; h += 2) { const u0 = hits[h] + 3, N = floor((hits[h + 1] - 3 - u0) / TREE); let last = null; for (let i = 0; i <= N * 2; i++) { const u = u0 + i * TREE / 2, crown = i % 2, w = crown ? 2.5 + wob(i, r) * .6 : 1.5, t = crown ? 4.6 + wob(r, i) * 1.1 : 3.4, at = (o, y) => { const V = v + o, x = u * s + V * c, z = u * c - V * s; return [x - X, H(x - X, z - Z) + y, z - Z]; }, now = [at(-w, .3), at(-w * .8, t * .66), at(0, t), at(w * .8, t * .66), at(w, .3)]; if (last) for (let k = 0; k < 4; k++) b.quad(last[k], now[k], now[k + 1], last[k + 1], { ka: .55 + .15 * min(k, 3 - k) }); last = now; } } if (r % 6 === 0) yield; } yield;
}
export const ORCHARDS = nuts.map((f, i) => ({ f, i, X: Math.round((f.x0 + f.x1) / 2), Z: Math.round((f.z0 + f.z1) / 2) })).map(({ f, i, X, Z }) => ({ name: `nuts_${i}`, xz: [X, Z], r: max(f.x1 - f.x0, f.z1 - f.z0) / 2 + 10, far: 4200, flat: true, *build(S) { S.b.bias = 1.2; yield* rows(S.b, f, S.H, X, Z); } }));
