// Two waters: the lake is the sea of this flight and lies at 0; the river below the dam lies 115 metres lower, and falls slowly towards the sea. tools/pipeline/places/cahora.py has the same numbers.
export const DAM = [489.1, -924, 172.1]; // the crest lies on a circle, bent towards the lake: its middle [x, z] and radius, from the satellite picture
export const RIVER = -114.8; // the river at the foot of the dam, seen from the lake
const X = [330, 900, 1200, 2200, 3600, 5000, 7100, 9900, 16400], Y = [-114.8, -114.8, -118.8, -122.8, -127.8, -133.8, -136.8, -142.8, -147.5];
export function level(x, z) { if (z >= -600 || !(x > DAM[0] || Math.hypot(x - DAM[0], z - DAM[1]) < DAM[2] + 7)) return 0; if (x <= X[0]) return Y[0]; for (let i = 1; i < X.length; i++) if (x < X[i]) return Y[i - 1] + (Y[i] - Y[i - 1]) * (x - X[i - 1]) / (X[i] - X[i - 1]); return Y[Y.length - 1]; }
// the same for the graphics card: the height of the water at q
const f = v => Number(v).toFixed(1); export const levelGLSL = `float wl = 0.; { vec2 q = vP + uOrg.xz; if (q.y < -600. && (q.x > ${f(DAM[0])} || length(q - vec2(${f(DAM[0])}, ${f(DAM[1])})) < ${f(DAM[2] + 7)})) { wl = ${f(Y[0])}; ${X.slice(1).map((x, i) => `if (q.x > ${f(X[i])}) wl = mix(${f(Y[i])}, ${f(Y[i + 1])}, clamp((q.x - ${f(X[i])}) / ${f(x - X[i])}, 0., 1.));`).join(' ')} } }`;
