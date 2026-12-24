// The places themselves. Each is { name, xz: [x, z] world metres, r: metres of ground needed, far: metres at which it is drawn, *build(S) }.
// Plan coordinates (x east, z south, from `xz`) come from OpenStreetMap by way of Overture Maps. S: { b: Builder, H(x, z): ground, boats(), add(), group, r }.
// A place without `build` is there already, in the land and the houses: it only needs to know where to look (points).
import * as THREE from 'three';
import { K, Builder, instances, place, mesh } from './kit.js';
import * as Mo from './models.js';
import { AIRFIELD, RUNWAY, planeGeo } from './airfield.js';
import { house, win } from './homes.js';
import { quality, clamp, lerp, smooth, noise2, U } from '../../shared.js';
const S_ = Math.sin, C_ = Math.cos, PI = Math.PI;
export const lib = {}; const model = (n, f) => lib[n] ||= f();
export const geo = { old: () => model('old', Mo.oldBoat), skiff: () => model('skiff', Mo.skiff), ...planeGeo, car0: () => model('car0', () => Mo.car(0)), car1: () => model('car1', () => Mo.car(1)), car2: () => model('car2', () => Mo.car(2)), car3: () => model('car3', () => Mo.car(3)), car4: () => model('car4', () => Mo.car(4)), car5: () => model('car5', () => Mo.car(5)), bike: () => model('bike', Mo.cyclist), tree0: () => model('tree0', () => Mo.tree(0, 3)), tree1: () => model('tree1', () => Mo.tree(1, 5)) };
function gallery(b, y, r, n = 20, h = 1.05, c = '#e6e3da') { b.set(c, K.gloss, .2); for (const k of [h, h * .55]) b.tube(Array.from({ length: 25 }, (_, i) => [S_(i / 24 * 2 * PI) * r, y + k, C_(i / 24 * 2 * PI) * r]), .028, 4); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; b.bar([S_(a) * r, y, C_(a) * r], [S_(a) * r, y + h, C_(a) * r], .024, 4); } }
function lantern(b, y, r, h, dome, period, seg = 12) { b.set('#1a2a30', K.glass); b.lathe([[r * .96, y], [r * .96, y + h]], seg); b.set('#e9e5da', K.gloss, .15); for (let i = 0; i < seg; i++) { const a = i / seg * 2 * PI; b.bar([S_(a) * r, y, C_(a) * r], [S_(a) * r, y + h, C_(a) * r], .05, 4); } b.tube(Array.from({ length: seg + 1 }, (_, i) => [S_(i / seg * 2 * PI) * r, y + h * .5, C_(i / seg * 2 * PI) * r]), .035, 4); b.set('#ffdca0', K.lamp, period); b.lathe([[r * .97, y + h * .25], [r * .985, y + h * .5], [r * .97, y + h * .75]], seg); b.set(dome, K.gloss, .15); b.lathe([[r * 1.16, y + h], [r * 1.14, y + h + .16], [r * .95, y + h + r * .42], [r * .6, y + h + r * .78], [r * .2, y + h + r * .95], [r * .2, y + h + r * .95], [r * .2, y + h + r * 1.2], [r * .13, y + h + r * 1.3], [0, y + h + r * 1.34]], 24); b.lathe([[r * .9, y + h], [r * 1.16, y + h]], 24); b.set('#c9ccc9', K.gloss); b.bar([0, y + h + r * 1.3, 0], [0, y + h + r * 2.1, 0], .02); }
function jetty(b, a, c, w, y, { deck = '#8b7d68', piles = 5, kind = K.wood } = {}) { const dx = c[0] - a[0], dz = c[1] - a[1], L = Math.hypot(dx, dz); b.push((a[0] + c[0]) / 2, 0, (a[1] + c[1]) / 2, Math.atan2(dx, dz)); b.set(deck, kind, kind === K.concrete ? 1 : 0); b.quad([w / 2, y, L / 2], [w / 2, y, -L / 2], [-w / 2, y, -L / 2], [-w / 2, y, L / 2]); b.set('#5b5145', kind, 1); b.box(0, y - .45, 0, w, .43, L, { top: false, bottom: true }); if (piles) { b.set('#3d352b', K.concrete, 1); for (let z = -L / 2 + 1; z < L / 2; z += piles) for (const s of [-1, 1]) b.bar([s * (w / 2 - .2), -1.5, z], [s * (w / 2 - .2), y + .1, z], .16, 5); } b.pop(); }
export const SITES = [];
export { RUNWAY };
SITES.push(AIRFIELD);

// ---------------------------------------------------------------- Tofo beach: the bay from the point to where the long beach begins
SITES.push({ name: 'tofo_beach', id: 'tofo_beach', xz: [9330, 180], r: 60, far: 4500, reach: 3200, size: 260,
  points: S => [[0, 0], [180, 110], [320, 170], [-90, -110], [-190, -250], [40, 130]].map(([x, z]) => [x, Math.max(2, S.H(x, z) + 2), z]) });

// ---------------------------------------------------------------- Barra lighthouse: a white round tower of thirteen metres on the dune, with a red lantern, and the keeper's houses
SITES.push({ name: 'barra_light', id: 'barra_light', xz: [8575, -6345], r: 110, far: 9000, reach: 3400, size: 24, *build(S) {
  const b = S.b, g = S.H(0, 0), W = '#dcd8cc', R = '#a5342a'; b.push(0, g, 0, 0, .012, -.02); b.set('#b9b1a0', K.concrete, .5); b.lathe([[3.6, -1.6], [3.5, .35], [3.5, .35], [0, .4]], 24);
  b.set(W, K.paint, .55); b.lathe([[2.55, .3], [2.42, 3], [2.22, 6.5], [2.02, 9.9]], 32); b.set(W, K.paint, .35); b.lathe([[2.02, 9.9], [2.25, 10.2], [2.75, 10.45], [2.75, 10.45], [2.75, 10.7], [2.75, 10.7], [0, 10.72]], 32); b.set(R, K.gloss, .3); b.lathe([[1.55, 10.7], [1.55, 11.35], [1.55, 11.35], [1.62, 11.4]], 24); gallery(b, 10.7, 2.6, 16, 1.0, '#a5342a'); lantern(b, 11.35, 1.42, 1.55, R, 6, 10);
  for (const [y, z] of [[2.6, 2.44], [6.1, 2.24]]) { win(b, 0, y, z, .55, 1.0, 0); win(b, z, y, 0, .55, 1.0, 1); } b.set('#5d4a37', K.wood); b.box(0, .3, 2.5, 1.0, 2.1, .16); b.pop(); S.lamp = [0, g + 12.1, 0]; yield;
  house(b, -9, 16, 11, 7, .25, S, { roof: '#9b9a92', hip: true, h: 2.9, wall: '#e2ddcf' }); house(b, -23, -26, 12, 7, .5, S, { roof: '#8e7a66', hip: true, h: 2.8 }); house(b, -5, -21, 6.5, 5, .1, S, { roof: '#a4a49c', h: 2.5 }); yield;
  S.g.set('#b5a583', K.dirt); S.g.patch(-4, 2, 20, 22, S.H, { inner: .5, cover: .75 }); S.g.strip([[-6, 24], [-22, 40], [-46, 58], [-80, 70]], 3, S.H, { edge: 1.4, cover: .8, step: 5 });
  { const T = []; for (let i = 0; i < [26, 44, 70][quality.level]; i++) { const a = S.r() * 2 * PI, R0 = 14 + 70 * Math.sqrt(S.r()), x = C_(a) * R0, z = S_(a) * R0; if (S.H(x, z) < 3 || Math.hypot(x + 9, z - 16) < 11 || Math.hypot(x + 23, z + 26) < 11) continue; const w = 1.4 + 2.6 * S.r(); T.push([S.r() < .5 ? 'milkwood' : 'thicket', x, z, { width: w, height: w * (.5 + .3 * S.r()), tint: [.85 + .3 * S.r(), .95 + .2 * S.r(), .8 + .2 * S.r()] }]); } S.plants(T); } },
  points: S => [S.lamp, [0, S.lamp[1] - 4, 0], [0, S.lamp[1] - 8, 0], [0, S.lamp[1] - 12, 0], [-9, S.H(-9, 16) + 3, 16], [-23, S.H(-23, -26) + 3, -26]] });

// ---------------------------------------------------------------- the sandbanks at the end of Barra
SITES.push({ name: 'barra_banks', id: 'barra_banks', xz: [2500, -8400], r: 60, far: 5000, reach: 3600, size: 700,
  points: S => [[0, 0], [-500, -250], [-250, -350], [300, 150], [500, 420], [-600, 100]].map(([x, z]) => [x, Math.max(1, S.H(x, z) + 1), z]) });

// ---------------------------------------------------------------- Ilha dos Porcos, in the middle of the bay
SITES.push({ name: 'pig_island', id: 'pig_island', xz: [-2600, -6420], r: 60, far: 5000, reach: 3600, size: 900,
  points: S => [[0, 0], [40, -560], [-420, 160], [420, 170], [0, 260], [-180, -260]].map(([x, z]) => [x, Math.max(1, S.H(x, z) + 6), z]) });

// ---------------------------------------------------------------- Inhambane: the long pier into the bay, with its T-shaped end
const PIER = [[-10.1, -12], [-271, 63]], HEAD = [[-302, 11.2], [-270, 123]], ARM = [[-279, 63], [-270, 22]];
SITES.push({ name: 'inhambane_pier', id: 'inhambane_pier', xz: [-7685, 1590], r: 330, far: 5500, reach: 3000, size: 150, *build(S) {
  const b = S.b; jetty(b, PIER[0], PIER[1], 7.2, 3.1, { kind: K.concrete, deck: '#a39a88', piles: 9 }); jetty(b, HEAD[0], HEAD[1], 11.5, 3.1, { kind: K.concrete, deck: '#9c9382', piles: 7 }); jetty(b, ARM[0], ARM[1], 9, 3.06, { kind: K.concrete, deck: '#a0978a', piles: 7 }); jetty(b, [-271, 62], [-288, 58], 7.2, 3.08, { kind: K.concrete, deck: '#a39a88', piles: 0 }); yield;
  const dx = PIER[1][0] - PIER[0][0], dz = PIER[1][1] - PIER[0][1], L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L; b.set('#8d897e', K.gloss, .6); for (let u = 12; u < L; u += 24) { const x = PIER[0][0] + ux * u - uz * 3.2, z = PIER[0][1] + uz * u + ux * 3.2; b.bar([x, 3, z], [x, 8.2, z], .07, 5); b.bar([x, 8.2, z], [x + uz * 1.5, 8.35, z - ux * 1.5], .05, 4); }
  b.set('#c9c3b4', K.paint, .5); for (const s of [-1, 1]) for (let u = 4; u < L - 4; u += 3) { const x = PIER[0][0] + ux * u - uz * 3.45 * s, z = PIER[0][1] + uz * u + ux * 3.45 * s; b.box(x, 3.1, z, .12, .95, .12); } yield;
  house(b, -283, 88, 15, 7.5, -1.29, S, { roof: '#9d6a52', kind: K.sheet, h: 3, annex: false, chimney: false, stoep: false }); // the shed on the pier's head is set on the deck by its ground function
  S.boats(geo.skiff(), [[-262, 40], [-258, 78], [-120, 38], [-60, 26], [-312, 60]].map(([x, z], i) => ({ x, z, y: 0, ry: 1.8 + i * .7, a: ['#2f5f86', '#c9622c', '#e2ddcf', '#3f7860', '#8a3a2f'][i], b: '#d8d8d4' })), 2200, 1); S.boats(geo.old(), [[-90, 50], [-150, 62], [-40, 44]].map(([x, z], i) => ({ x, z, y: .1, ry: 2 + i * .5, a: ['#3f6076', '#6b4a30', '#4b6a58'][i], b: '#b9b29f' })), 1800, 1); },
  points: S => [[-140, 3.4, 26], [-15, 3.4, -10], [-271, 3.4, 63], [-300, 3.4, 14], [-272, 3.4, 120], [-200, 3.4, 43]] });

// circles (metres from the place) where no generic building may be drawn, because the real one stands here
export const KEEP = { airfield: AIRFIELD.keep, barra_light: [[0, 0, 9], [-9, 16, 9], [-23, -26, 10], [-5, -21, 8], [-3, 4, 6]], inhambane_pier: [[-283, 88, 12]] };
