// Tufo, the dance of the women of the Ilha and of the coast of Nampula: rows of dancers in the same capulana and the same headscarf, who also sing, and four flat drums behind them.
// How many dance, how they dress and what they beat: research/nacala.json. The cloth, the steps and the tune are drawn freely.
import { look, rgb, WEAR } from './people_kit.js';
import { quality } from '../shared.js';
const SETS = [['#d9902c', '#2d5d8c', '#f0e4c8'], ['#2f8a68', '#e3b23e', '#e9e2cf'], ['#7d3f86', '#e6a83c', '#f0e4c8']], TONE = ['#4a2f1f', '#5e3d28', '#3c261a', '#6a4630'];
const { cos, sin, PI } = Math;

// S: the stretch of beach (people.js). u, s: where along it and how far from the water. n: dancers, k: which cloth. They look at the sea, and at us
export function tufo(S, u, s, n, k = 0) {
  const r = S.r, few = [.85, .9, 1][quality.level], [cloth, scarf, top] = SETS[k % SETS.length], rows = n > 12 ? 3 : 2, per = Math.max(4, Math.round(n * few / rows));
  const dressed = () => look(r, 'woman', { young: true, set: L => { L.h = .97 + r() * .06; L.col[0] = rgb(TONE[r() * 4 | 0]); L.col[2] = L.col[3] = rgb(cloth); L.col2[0] = rgb(top); L.col2[1] = rgb(scarf); L.body = [1, r() * .2, .8 + 2 * 5, 1]; L.fit = [.34, .1, .9, WEAR.skirt + WEAR.doek + r() * .98]; } });
  for (let j = 0; j < rows; j++) for (let i = 0; i < per; i++) { const A = S.put(u + (i - (per - 1) / 2) * 1.35 + (j % 2) * .67, s + j * 1.7, 'woman', 'tufo', { yaw: S.yawSea, ph: 0, exact: true, look: dressed() }); if (j === 0 && i === per >> 1) S.star = A; }
  for (let i = 0; i < 4; i++) S.put(u + (i - 1.5) * 1.5, s + rows * 1.7 + 1.4, i % 2 ? 'man' : 'woman', 'drum', { yaw: S.yawSea, ph: 0, exact: true, held: [['framedrum', null]], ...(i % 2 ? {} : { look: dressed() }) });
  for (let i = 0; i < Math.round(20 * few); i++) { const e = i % 2 ? 1 : -1, a = .1 + r() * 1.1, q = 8.5 + r() * 3.4, kid = r() < .45; S.put(u + e * cos(a) * q, s + 2 + sin(a) * q * .8, kid ? (r() < .5 ? 'boy' : 'girl') : r() < .6 ? 'woman' : 'man', r() < .4 ? 'clap' : kid && r() < .4 ? 'cheer' : ['arms', 'hips', 'stand2', 'behind'][r() * 4 | 0], { yaw: S.yawSea + PI + e * cos(a) * .9 }); }
  S.strips.push({ kind: 'mess', pts: [[-5, 0], [0, 1.6], [5, 0]].map(([a, b]) => { const p = S.loc(u + a, s + b); return [p[0], p[2]]; }), fade: .7 });
  let wait = 0; const old = S.sounds; S.sounds = (dt, t) => { old?.(dt, t); if ((wait -= dt) < 0) { wait = .5; if (S.it.dist < 2600) S.hear('tufo', S.star, 1); } };
}
