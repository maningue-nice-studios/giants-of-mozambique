// A baobab (embondeiro): a trunk like a barrel, a few arms that all begin at the top of it, and at Christmas, when the rains have come, a thin green crown. No two alike: every one has a random stream of its own.
import { K } from './kit.js';
import { rng, lerp } from '../../shared.js';
const { sin, cos, PI } = Math;
// b: builder, at (x, y, z); h: how tall, r: radius of the trunk near the ground
export function baobab(b, x, y, z, h, r, seed = 1) {
  const R = rng(seed * 977 + 13), t = h * (.42 + .08 * R()), knob = (p, k) => { b.push(...p); b.lathe([[0, -k], [k * .75, -k * .66], [k, 0], [k * .75, k * .66], [0, k]], 8); b.pop(); }, bark = ['#9a8a7c', '#a29080', '#8f8176'][R() * 3 | 0], tips = [];
  b.push(x, y, z, R() * 6); b.set(bark, K.paint, .55);
  b.lathe([[r * 1.35, -.8], [r * 1.12, .5], [r, t * .25], [r * (1.02 + .06 * R()), t * .5], [r * .86, t * .82], [r * .5, t * 1.02], [0, t * 1.1]], 14);
  const n = 6 + (R() * 3 | 0); for (let i = 0; i < n; i++) { const a = i / n * PI * 2 + (R() - .5) * .5, l = h * (.34 + .16 * R()), up = .45 + .55 * R(), d = [sin(a), cos(a)], k = r * (.26 + .10 * R()), p0 = [d[0] * r * .45, t * .86, d[1] * r * .45], p1 = [d[0] * (r * .7 + l * .42), t * .95 + l * .42 * up, d[1] * (r * .7 + l * .42)], p2 = [d[0] * (r * .7 + l * .86) + (R() - .5) * 1.2, t + l * (.5 + .55 * up), d[1] * (r * .7 + l * .86) + (R() - .5) * 1.2];
    b.set(bark, K.paint, .55); b.bar(p0, p1, k, 6); b.bar(p1, p2, k * .6, 6); knob(p1, k * 1.02); knob(p2, k * .62); for (let j = 0; j < 4; j++) { const e = a + (j - 1.5) * .55 + (R() - .5) * .3, s = l * (.3 + .25 * R()), q = [p2[0] + sin(e) * s, p2[1] + s * (.1 + .5 * R()), p2[2] + cos(e) * s], o = j & 1 ? p1 : p2; b.bar(o, q, k * .22, 4); tips.push(q); } tips.push(p2); }
  for (const q of tips) for (let i = 0; i < 7; i++) { const w = h * (.028 + .034 * R()); b.set(['#5d7a37', '#6b8741', '#4f6c30', '#7a9350'][R() * 4 | 0], K.leaf, .7); b.push(q[0] + (R() - .5) * h * .13, q[1] + (R() - .35) * h * .07, q[2] + (R() - .5) * h * .13, R() * 6, R() * .5); b.lathe([[0, -.6 * w], [w * .7, -.42 * w], [w, 0], [w * .72, .5 * w], [0, .7 * w]], 7); b.pop(); }
  b.pop();
}
// a group of them as one place of its own: trees [[x, z, height, radius], ...] in world metres round xz
export const baobabs = (name, xz, trees, title) => ({ name, id: 'baobab', title, xz, r: 90, far: 5200, reach: 2800, size: 16, *build(S) { S.trees = trees.map(([x, z, h, r], i) => { const u = x - xz[0], v = z - xz[1], y = S.H(u, v); baobab(S.b, u, y, v, h, r, i + x); S.g?.set('#b39670', K.dirt); S.g?.patch(u, v, r * 2.6, r * 2.4, S.H, { inner: .4, cover: .6 }); return [u, y, v, h, r]; }); yield; },
  points: S => { const [u, y, v, h, r] = S.trees[0]; return [[u, y + h, v], [u, y + h * .5, v], [u, y + .5, v], [u - h * .4, y + h * .72, v], [u + h * .4, y + h * .72, v], [u, y + h * .72, v + h * .4]]; } });
