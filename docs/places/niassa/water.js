// The Lugenda falls slowly on its way to the Rovuma, and no two kilometres of it stand at the same height. tools/pipeline/places/niassa.py has the same numbers.
const T = [-15400, -9300, -5600, -1300, 3700, 8700, 10000, 11100, 12600, 14000, 15500, 17000, 20900], Y = [0, -3, -4.5, -6.5, -8.5, -11.5, -13, -15.5, -18.5, -21, -23, -24.5, -27.5]; // t: metres down the valley, y: height of the water
export const RIVER = -9;
export function level(x, z) { const t = .75 * x - .66 * z; if (t <= T[0]) return Y[0]; for (let i = 1; i < T.length; i++) if (t < T[i]) return Y[i - 1] + (Y[i] - Y[i - 1]) * (t - T[i - 1]) / (T[i] - T[i - 1]); return Y[Y.length - 1]; }
// the same for the graphics card: the height of the water at q
const f = v => Number(v).toFixed(1); export const levelGLSL = `float wl = ${f(Y[0])}; { vec2 q = vP + uOrg.xz; float rt = .75 * q.x - .66 * q.y; ${T.slice(1).map((t, i) => `if (rt > ${f(T[i])}) wl = mix(${f(Y[i])}, ${f(Y[i + 1])}, clamp((rt - ${f(T[i])}) / ${f(t - T[i])}, 0., 1.));`).join(' ')} }`;
