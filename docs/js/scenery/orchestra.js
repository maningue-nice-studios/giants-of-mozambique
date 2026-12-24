// A timbila orchestra of the Chopi: rows of wooden xylophones with gourds under the keys, the dancers in front, rattles between them and the village around it.
// What it is made of, and how many play and dance: research/inharrime.json. The clothes, the cloth and the order of the rows are drawn freely.
import { look, rgb, WEAR } from './people_kit.js';
import { quality } from '../shared.js';
const { sin, cos, PI, abs } = Math;
const KEY = ['#6d3f26', '#7a4a2c', '#5f3621', '#835233'], GOURD = ['#a97c3f', '#94682f', '#b98d4e', '#7d5628'];

// one instrument: origin on the ground, the player sits at -z and looks to +z. w: width, n: keys, big: the low one, four broad keys and a standing player
function timbila(B, at, yaw, r, w, n, big) {
  const c = cos(yaw), s = sin(yaw), y0 = big ? .62 : .36, d = big ? .62 : .36, L = (x, y, z) => [at[0] + x * c + z * s, at[1] + y, at[2] - x * s + z * c], rot = [0, yaw, 0], rough = .85;
  for (const z of [-d * .3, d * .3]) B.box(w + .16, .05, .06, '#4a2f1c', { at: L(0, y0 - .06, z), rot, rough }); // the frame
  for (const x of [-w / 2 - .03, w / 2 + .03]) { B.box(.06, y0, .06, '#4a2f1c', { at: L(x, y0 / 2 - .03, -d * .3), rot, rough }); B.box(.06, y0, .06, '#4a2f1c', { at: L(x, y0 / 2 - .03, d * .3), rot, rough }); }
  B.tube([L(-w / 2, y0 - .05, d * .3), L(-w * .3, y0 + .02, d * .95), L(0, y0 + .04, d * 1.15), L(w * .3, y0 + .02, d * .95), L(w / 2, y0 - .05, d * .3)], .02, '#8a6238', { n: 5, rough }); // the bow that keeps it away from the knees
  for (let i = 0; i < n; i++) { const k = (i + .5) / n - .5, q = 1 - .32 * (k + .5), x = k * w; B.box(w / n * .8, .028, d * q * 1.15, KEY[i % 4], { at: L(x, y0, 0), rot, rough: .6 }); if (i % 2 === 0 || big) { const g = Math.min(big ? .15 : .085, w / n * 1.1) * (1.1 - .4 * (k + .5)); B.ball(g, GOURD[r() * 4 | 0], { at: L(x, y0 - .09 - g * .9, 0), n: 8, rough: .7, scale: [1, 1.2, 1] }); } }
  if (!big) { B.cyl(.2, .17, .24, '#5b3a22', { at: L(0, .12, -.62), n: 8, rough }); } // a low stool
}
const SKIN = ['#4a2f1f', '#5e3d28', '#3c261a', '#6a4630'];
const dressed = (r, o) => look(r, 'man', { young: true, set: L => { L.h = .98 + r() * .08; L.w = .95 + r() * .1; L.col = [rgb(SKIN[r() * 4 | 0]), rgb('#120e0c'), rgb(o.top), rgb(o.cloth)]; L.col2 = [rgb(o.trim), rgb(o.trim), 0, .02]; L.body = [0, .05, .8 + 2 * (o.long ?? 3), o.print ?? 0]; L.fit = [o.bare ? -1 : .4, .2, .9, WEAR.skirt + (o.band ? WEAR.doek : 0) + r() * .98]; } });

// S: the stretch of beach it stands on (people.js). They play with their backs to the water. n players, m dancers
export function orchestra(S, u, s, n, m) {
  const r = S.r, face = S.yawSea + PI, B = S.B, few = [.7, .85, 1][quality.level]; n = Math.round(n * few); m = Math.round(m * few);
  const back = Math.max(1, Math.round(n * .3)), front = n - back, spot = (x, z, big) => { const p = S.loc(u + x, s + z), yaw = face - x * .035; timbila(B, p, yaw, r, big ? 1.5 : 1.25, big ? 4 : 12, big); return yaw; };
  // the player stands .62 m behind the keys (towards the water), whichever way the instrument is turned
  const player = (x, z, big) => { const yaw = spot(x, z, big), A = S.put(u + x, s + z, 'man', big ? 'timbila_low' : 'timbila', { yaw, ph: 0, exact: true, look: dressed(r, { top: '#e2dccb', cloth: '#a8672c', trim: '#c98a34', long: 4 }) }), k = big ? .68 : .62; A.x -= sin(yaw) * k; A.z -= cos(yaw) * k; return A; };
  for (let i = 0; i < front; i++) { const x = (i - (front - 1) / 2) * 1.75, A = player(x, .05 * x * x * .4, false); if (i === front >> 1) S.star = A; }
  for (let i = 0; i < back; i++) player((i - (back - 1) / 2) * 2.6, -2.3, true);
  for (let i = 0; i < m; i++) { const row = m > 7 ? i % 2 : 0, k = m > 7 ? i >> 1 : i, N = m > 7 ? Math.ceil(m / 2) : m; S.put(u + (k - (N - 1) / 2) * 1.7 + row * .85, s + 5 + row * 1.9, 'man', 'stamp', { yaw: face, ph: 0, exact: true, held: [['shield', null]], look: dressed(r, { top: '#e2dccb', cloth: '#8a5a26', trim: '#d9a53a', bare: true, band: true, long: 2 }) }); }
  for (const k of [-1, 1]) S.put(u + k * 2.1, s + 2.5, 'man', 'rattle', { yaw: face, ph: 0, exact: true, held: [['rattle', null]], look: dressed(r, { top: '#e2dccb', cloth: '#a8672c', trim: '#c98a34', long: 4 }) }); // the rattles stand between the players and the dancers and hold them together
  // the village has come to listen, in a loose half circle on both sides, so that the front stays open
  for (let i = 0; i < Math.round(22 * few); i++) { const k = i % 2 ? 1 : -1, a = .25 + r() * .95, q = 9.5 + r() * 3.2, kid = r() < .35; S.put(u + k * cos(a) * q * 1.05, s + 3 + sin(a) * q * .8, kid ? (r() < .5 ? 'boy' : 'girl') : r() < .62 ? 'woman' : 'man', kid && r() < .5 ? 'cheer' : r() < .3 ? 'clap' : ['arms', 'hips', 'stand2', 'behind'][r() * 4 | 0], { yaw: S.yawSea - k * cos(a) * .9 }); }
  S.strips.push({ kind: 'mess', pts: [[-5, 3.2], [0, 5.2], [5, 3.2]].map(([a, b]) => { const p = S.loc(u + a, s + b); return [p[0], p[2]]; }), fade: .7 });
  let wait = 0; const old = S.sounds; S.sounds = (dt, t) => { old?.(dt, t); if ((wait -= dt) < 0) { wait = .5; if (S.it.dist < 2600) S.hear('timbila', S.star, 1); } };
}
