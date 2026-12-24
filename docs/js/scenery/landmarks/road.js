// A stretch of main road with cars that drive, on the left as in Mozambique. The road itself is on the ground already: this only needs its line, in world metres, from OpenStreetMap.
import { quality } from '../../shared.js';
export function road({ name, path, far = 3600, gap = 110, speed = 15, side = 1.9 }) {
  const X = path.map(p => p[0]), Z = path.map(p => p[1]), mid = a => (Math.min(...a) + Math.max(...a)) / 2, at = [mid(X), mid(Z)], r = Math.max(...path.map(p => Math.hypot(p[0] - at[0], p[1] - at[1]))) + 40;
  return { name, xz: at, r, far: far + r, *build(S) {
    const P = [], put = (x, z) => P.push([x, S.H(x, z) + .06, z]);
    for (let i = 1; i < path.length; i++) { const [a, b] = [path[i - 1], path[i]], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 35)); for (let k = i > 1 ? 1 : 0; k <= n; k++) put(a[0] + (b[0] - a[0]) * k / n - at[0], a[1] + (b[1] - a[1]) * k / n - at[1]); } yield;
    S.traffic(P, [[-side, 1, speed], [side, -1, speed]], far + r, gap * [1.5, 1.15, 1][quality.level]); } };
}
