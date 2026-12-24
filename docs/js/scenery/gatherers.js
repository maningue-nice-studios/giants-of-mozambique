// Low tide: women in capulanas and their children, bent over at the edge of the reef pools, each with a bucket for the shellfish. How they are dressed is drawn freely; that they come is in research/chidenguele.json.
import * as THREE from 'three';
import { look, rgb, WEAR } from './people_kit.js';
import { quality } from '../shared.js';
const CLOTHS = [['#d98a2b', '#2f5a86'], ['#2f7a5a', '#e0b13c'], ['#7a3f7c', '#e2a13a'], ['#c65a2e', '#3a4c7a'], ['#2f6f8f', '#e6c45a'], ['#8f9a35', '#6a3a5c']], TOPS = ['#d9cfb8', '#c98a6a', '#8fa3ad', '#b8b27a', '#a97f9c', '#7d9a86'], PAILS = ['#3f7fa8', '#d8b13a', '#d9d6cc', '#4f8f5f', '#b85a3a'].map(c => new THREE.Color(c));
const any = (r, a) => a[r() * a.length | 0];
const wrapped = r => look(r, 'woman', { young: true, set: L => { const [cloth, scarf] = any(r, CLOTHS); L.col[2] = rgb(any(r, TOPS)); L.col[3] = rgb(cloth); L.col2[1] = rgb(scarf); L.body = [1, r() * .2, .8 + 2 * 5, 1]; L.fit = [.34, .1, .9, WEAR.skirt + WEAR.doek + r() * .98]; } });
// S: the stretch of beach (people.js). u: metres along it, n: women
export function gatherers(S, u, n) {
  const r = S.r; n = Math.max(3, Math.round(n * [.6, .8, 1][quality.level]));
  for (let i = 0; i < n; i++) {
    const x = u + (i - (n - 1) / 2) * 4.2 + (r() - .5) * 2, s = 2 + r() * 5, bent = i % 4 !== 3, A = S.put(x, s, 'woman', bent ? 'pick' : 'hips', { yaw: r() * 6, look: wrapped(r), held: [['bucket', any(r, PAILS)]] }); if (i === n >> 1) S.star = A;
    if (i % 2 === 0) S.put(x + 1.2 + r(), s - .6 + r() * 1.4, any(r, ['girl', 'boy']), any(r, ['pick', 'crouch', 'pick', 'point']), { yaw: r() * 6 });
  }
  S.walk([[u - 40, 9], [u + 50, 10]], 'woman', 'walk', 1.1, { from: .3, look: wrapped(r) }); S.track([[u - 50, 11], [u + 55, 12]]); S.kids = true;
}
