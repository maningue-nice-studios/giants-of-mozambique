// Whale sharks, manta rays, turtles, dolphins and stingrays: everything that is mostly seen through the water.
// Bodies are lofted from measured profiles and painted by code; one small instanced system swims them all, bending each spine in the vertex shader.
// Approach to sculpting from code after the animals of Mabamba by soldierinwhite (GPL-3.0).
import * as THREE from 'three';
import { U, quality, rng as makeRng, clamp, lerp, smooth, damp, angleDelta, noise2 } from '../shared.js';
import { PLACE } from '../place.js';
import { both, has } from '../i18n.js';
import { wet } from '../world/fx.js';
import { grainTile, seaUniforms, SEA_GLSL } from '../world/sea.js';

const TAU = Math.PI * 2, { sin, cos, abs, min, max, sqrt, atan2, hypot, floor } = Math;
const rgb = h => [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255];
const mix3 = (a, b, t) => { t = clamp(t); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
const dim = (c, k) => [c[0] * k, c[1] * k, c[2] * k];

// ---------- shapes ----------
// smooth curve through rows [x, a, b, c...], monotone tangents so that a profile never overshoots
function curve(rows) {
  const n = rows.length, k = rows[0].length - 1, M = Array.from({ length: k }, (_, c) => { const d = [], m = []; for (let i = 0; i < n - 1; i++) d.push((rows[i + 1][c + 1] - rows[i][c + 1]) / (rows[i + 1][0] - rows[i][0])); for (let i = 0; i < n; i++) { const a = d[i - 1] ?? d[i], b = d[i] ?? a; m.push(a * b <= 0 ? 0 : 2 * a * b / (a + b)); } return m; });
  return (x, out = []) => { let i = 0; while (i < n - 2 && x > rows[i + 1][0]) i++; const h = rows[i + 1][0] - rows[i][0], t = clamp((x - rows[i][0]) / h), t2 = t * t, t3 = t2 * t;
    for (let c = 0; c < k; c++) out[c] = (2 * t3 - 3 * t2 + 1) * rows[i][c + 1] + (t3 - 2 * t2 + t) * h * M[c][i] + (3 * t2 - 2 * t3) * rows[i + 1][c + 1] + (t3 - t2) * h * M[c][i + 1]; return out; };
}
class Shape { // collects closed parts; every part gets smooth normals and is turned outside out if need be
  constructor() { this.P = []; this.N = []; this.C = []; this.T = []; this.I = []; }
  add(P, T, C, I) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); let v = 0;
    for (let i = 0; i < I.length; i += 3) { const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3; v += P[a] * (P[b + 1] * P[c + 2] - P[b + 2] * P[c + 1]) + P[a + 1] * (P[b + 2] * P[c] - P[b] * P[c + 2]) + P[a + 2] * (P[b] * P[c + 1] - P[b + 1] * P[c]); }
    if (v < 0) for (let i = 0; i < I.length; i += 3) { const a = I[i]; I[i] = I[i + 1]; I[i + 1] = a; }
    g.setIndex(I); g.computeVertexNormals(); const n = g.attributes.normal.array, base = this.P.length / 3;
    for (let i = 0; i < P.length; i++) { this.P.push(P[i]); this.N.push(n[i]); this.C.push(C[i]); } for (const t of T) this.T.push(t); for (const i of I) this.I.push(i + base);
  }
  // rings along t; prof(t) -> [w, h, yc] as fractions of L. sq > 0 flattens the sides, lens thins the edge (rays)
  loft(prof, L, n, m, { t0 = 0, t1 = 1, nose = .42, sq = 0, lens = 0, ease = 1.5, x0 = 0, tint = null, bow = 0, map = false } = {}) {
    const P = [], T = [], C = [], I = [], o = [], col = tint || [1, 1, 1];
    for (let i = 0; i <= n; i++) { const u = i / n, t = t0 + (t1 - t0) * (ease === 1 ? u : u < .5 ? Math.pow(u * 2, ease) / 2 : 1 - Math.pow((1 - u) * 2, 1.25) / 2); prof(t, o);
      for (let j = 0; j < m; j++) { const a = j / m * TAU, s = sin(a), c = -cos(a), q = 1 + sq * (s * c) * (s * c) * 1.6, e = lens ? Math.pow(max(0, 1 - s * s), lens) : 1;
        P.push(x0 + s * o[0] * .5 * L * q, (o[2] + c * o[1] * .5 * q * e) * L, (nose - t - bow * t * t * t * (1 - c * c)) * L); T.push(t0 === 0 || map ? clamp((t - t0) / (t1 - t0)) : .5, tint ? .97 : (1 - abs(1 - a / Math.PI)) * .9); C.push(...col); } }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * m + j, b = i * m + (j + 1) % m; I.push(a, a + m, b, b, a + m, b + m); }
    for (const e of [0, n]) { prof(e ? t1 : t0, o); const c = P.length / 3; P.push(x0, o[2] * L, (nose - (e ? t1 : t0)) * L); T.push(e ? 1 : 0, tint ? .97 : .45); C.push(...col); for (let j = 0; j < m; j++) { const a = e * m + j, b = e * m + (j + 1) % m; e ? I.push(c, b, a) : I.push(c, a, b); } }
    this.add(P, T, C, I); return this;
  }
  // a fin: leading and trailing edge as rows [x, y, t] from root to tip (fractions of L), th = thickness at the root, col(s, u, side) -> rgb
  fin(le, te, L, { th = .02, ns = 7, nu = 5, nose = .42, col = () => [1, 1, 1], pair = false, round = .35 } = {}) {
    const rows = r => curve(r.map((q, i) => [i / (r.length - 1), ...q])), A = rows(le), B = rows(te), us = nu < 4 ? [0, .35, 1] : [0, .05, .18, .42, .72, 1].slice(0, nu + 1), nU = us.length - 1, ring = nU * 2, a = [], b = [], a2 = [], b2 = [];
    for (const m of pair ? [1, -1] : [1]) {
      const P = [], T = [], C = [], I = [], nn = new THREE.Vector3(), ch = new THREE.Vector3(), sp = new THREE.Vector3();
      for (let i = 0; i <= ns; i++) { const s0 = i / ns, s = 1 - (1 - s0) * (1 - s0 * .35), k = s > 1 - round ? sqrt(max(0, 1 - ((s - 1 + round) / round) ** 2)) * .97 + .03 : 1; A(s, a); B(s, b); A(max(0, s - .1), a2); B(max(0, s - .1), b2);
        ch.set(b[0] - a[0], b[1] - a[1], -(b[2] - a[2])); sp.set(a[0] + b[0] - a2[0] - b2[0], a[1] + b[1] - a2[1] - b2[1], -(a[2] + b[2] - a2[2] - b2[2])); if (s < .001) { A(.1, a2); B(.1, b2); sp.set(a2[0] + b2[0] - a[0] - b[0], a2[1] + b2[1] - a[1] - b[1], -(a2[2] + b2[2] - a[2] - b[2])); } nn.crossVectors(ch, sp).normalize(); if (nn.y < -.2 || nn.x < 0 && abs(nn.y) < .2) nn.negate();
        const h = th * (1 - .86 * s) * (1 + .7 * Math.exp(-s * 14)), mx = .5;
        for (let j = 0; j < ring; j++) { const top = j <= nU, u0 = us[top ? j : ring - j], u = mx + (u0 - mx) * (.35 + .65 * k), y = (top ? 1 : -1) * h * .5 * 2.6 * (sqrt(u0) - u0) * (u0 < .001 ? 0 : 1);
          P.push(m * (a[0] + (b[0] - a[0]) * u + nn.x * y) * L, (a[1] + (b[1] - a[1]) * u + nn.y * y) * L, (nose - a[2] - (b[2] - a[2]) * u) * L + nn.z * y * L); T.push(.5, .97); C.push(...col(s, u0, top ? 1 : -1)); } }
      for (let i = 0; i < ns; i++) for (let j = 0; j < ring; j++) { const p = i * ring + j, q = i * ring + (j + 1) % ring; I.push(p, p + ring, q, q, p + ring, q + ring); }
      const c = P.length / 3, l = ns * ring; let x = 0, y = 0, z = 0; for (let j = 0; j < ring; j++) { x += P[(l + j) * 3]; y += P[(l + j) * 3 + 1]; z += P[(l + j) * 3 + 2]; I.push(c, l + (j + 1) % ring, l + j); } P.push(x / ring, y / ring, z / ring); T.push(.5, .97); C.push(...col(1, .5, 1)); this.add(P, T, C, I);
    } return this;
  }
  done() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.T, 2));
    const c = new THREE.Color(), C = new Float32Array(this.C.length); for (let i = 0; i < C.length; i += 3) { c.setRGB(this.C[i], this.C[i + 1], this.C[i + 2], THREE.SRGBColorSpace); C[i] = c.r; C[i + 1] = c.g; C[i + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setIndex(this.I); return g; }
}
// the skin of the body: across = nose to tail, up = belly (0) to back (1), both sides alike. The top rows stay white for the fins
function skin(w, h, paint) {
  const d = new Uint8Array(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = (y + .5) / h / .9, c = v > 1.03 ? [1, 1, 1] : paint((x + .5) / w, min(1, v)), i = (y * w + x) * 4; d[i] = c[0] * 255; d[i + 1] = c[1] * 255; d[i + 2] = c[2] * 255; d[i + 3] = 255; }
  const t = new THREE.DataTexture(d, w, h); t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
const spot = (t, v, a, b, ra, rb) => Math.exp(-(((t - a) / ra) ** 2 + ((v - b) / rb) ** 2)), fb = (x, y) => noise2(x, y) * .6 + noise2(x * 2.1 + 5, y * 2.1) * .4;

// ---------- the animals ----------  shape(d): d = 1 close, 0 far.   Lengths are fractions of L
const CICHLID = o => ({ L: o.L, mode: 1, clear: 24, rough: .4, plain: 1, tex: [128, 64],
  shape(d) { const S = new Shape(), L = this.L, p = curve([[0, .02, .05, -.03], [.04, .055, .13, -.02], [.12, .10, .24, 0], [.22, .125, .32, .012], [.36, .125, .345, .012], [.5, .10, .29, .010], [.62, .066, .20, .006], [.74, .036, .125, .002], [.82, .024, .10, 0], [.86, .012, .10, 0]]); S.loft(p, L, d ? 26 : 9, d ? 16 : 8, { t1: .86, ease: 1 });
    const fin = rgb(o.fin), edge = rgb(o.edge || o.fin), q = { ns: d ? 4 : 2, nu: 3, th: .012 }; S.fin([[0, .15, .24], [0, .21, .27], [0, .235, .32]], [[0, .07, .72], [0, .16, .76], [0, .225, .74]], L, { ...q, col: s => mix3(fin, edge, smooth(.7, 1, s)) }); S.fin([[0, -.11, .56], [0, -.17, .62], [0, -.19, .66]], [[0, -.05, .73], [0, -.12, .75], [0, -.17, .73]], L, { ...q, col: () => fin });
    S.fin([[0, .0, .82], [0, .07, .90], [0, .135, .985]], [[0, .0, .97], [0, .06, .99], [0, .125, 1.02]], L, { ...q, col: s => mix3(fin, edge, s * .5) }); S.fin([[0, .0, .82], [0, -.07, .90], [0, -.125, .98]], [[0, .0, .97], [0, -.06, .99], [0, -.12, 1.01]], L, { ...q, col: s => mix3(fin, edge, s * .5) });
    S.fin([[.055, -.02, .27], [.11, -.04, .31], [.15, -.06, .36]], [[.055, -.06, .31], [.10, -.075, .37], [.14, -.075, .40]], L, { ...q, pair: true, col: () => fin }); return S.done(); },
  paint() { const back = rgb(o.back), side = rgb(o.side), belly = rgb(o.belly), dark = rgb(0x0a0c10), c = k => rgb(o[k]); return (t, v) => { const n = fb(t * 30, v * 8); let k = mix3(mix3(belly, side, smooth(.15, .4, v)), back, smooth(.62, .92, v)); if (o.bars) k = mix3(k, c('bars'), .85 * smooth(.35, .6, sin(t * 48)) * smooth(.2, .16, abs(v - .62) - .2) * smooth(.16, .22, t)); if (o.spots) for (const a of [.3, .5, .68]) k = mix3(k, c('spots'), .8 * spot(t, v, a, .62, .03, .08)); if (o.line) k = mix3(k, c('line'), .9 * smooth(.05, .02, abs(v - .86)));
    if (o.blaze) k = mix3(k, c('blaze'), smooth(.74, .84, v + .1 * smooth(.1, .0, t)) * smooth(1.2, .9, v + .2 * (t > .8)) * (t < .5 ? 1 : .55)); return mix3(dim(k, .85 + .3 * n), dark, spot(t, v, .10, .66, .014, .05)); }; } });
const DOLPHIN_FINS = (S, L, d, o) => { const q = { ns: d ? 9 : 3, nu: d ? 5 : 3 }, back = rgb(o.fin), low = rgb(o.low || o.fin);
  S.fin([[0, .075, .425], [0, .115, .47], [0, .148, .515], [0, .172, .553]], [[0, .075, .575], [0, .105, .553], [0, .136, .556], [0, .172, .566]].map(r => o.dorsal ? [r[0], r[1], r[2]] : r), L, { ...q, th: .022, col: (s, u) => mix3(back, dim(back, 1.25), (1 - abs(u - .55) * 2) * .5) });
  S.fin([[.045, -.042, .225], [.085, -.075, .262], [.115, -.10, .31], [.13, -.115, .358]], [[.045, -.045, .292], [.075, -.074, .315], [.10, -.098, .342], [.122, -.114, .366]], L, { ...q, th: .02, pair: true, col: () => low });
  S.fin([[.0, 0, .925], [.045, 0, .955], [.088, 0, .985], [o.fluke || .115, 0, 1.022]], [[.0, 0, 1.0], [.04, 0, 1.005], [.082, 0, 1.012], [o.fluke || .115, 0, 1.032]], L, { ...q, th: .017, pair: true, col: () => dim(back, 1.05) }); };
// a turtle: shell, head and four flippers. big: size of the head; soft: a leatherback, long and ridged, without scutes
function turtle(k, d) {
  const S = new Shape(), L = k.L, c = rgb(k.tone.fin), e = rgb(k.tone.edge), h = rgb(k.tone.head), g = k.big || 1, f = k.soft ? 1.22 : 1;
  const p = k.soft ? curve([[.20, .10, .06, 0], [.24, .30, .13, .004], [.32, .46, .20, .012], [.44, .50, .225, .016], [.58, .43, .205, .014], [.72, .30, .160, .010], [.86, .14, .100, .004], [.96, .04, .040, 0]]) : curve([[.22, .16, .06, 0], [.25, .36, .13, .006], [.32, .54, .20, .014], [.43, .64, .238, .020], [.55, .63, .232, .018], [.68, .53, .195, .013], [.80, .36, .140, .007], [.90, .16, .080, .002], [.94, .05, .040, 0]]); S.loft(p, L, d ? 30 : 10, d ? 30 : 10, { t0: .20, t1: k.soft ? .96 : .94, nose: .5, lens: .32, ease: 1.2, map: true });
  const hd = curve([[0, .035 * g, .040 * g, .012], [.02, .072 * g, .076 * g, .014], [.06, .104 * g, .102 * g, .014], [.11, .112 * g, .104 * g, .010], [.17, .100 * g, .092 * g, .004], [.26, .120, .090, 0]]); S.loft(hd, L, d ? 12 : 5, d ? 12 : 6, { t0: 0, t1: .26, nose: .5, ease: 1, tint: h });
  const q = { ns: d ? 8 : 3, nu: d ? 5 : 3, nose: .5, pair: true }, col = (s, u) => mix3(c, e, .55 * smooth(.55, .7, noise2(s * 11 + 2, u * 6)) + .4 * smooth(.85, 1, u));
  S.fin([[.17, 0, .25], [.32 * f, .004, .22], [.44 * f, .006, .29], [.52 * f, .002, .40], [.555 * f, 0, .49]], [[.20, 0, .39], [.31 * f, .002, .375], [.40 * f, .003, .42], [.49 * f, .001, .485], [.548 * f, 0, .515]], L, { ...q, th: .034, col }); S.fin([[.14, 0, .80], [.23, -.004, .86], [.27, -.008, .95]], [[.08, 0, .90], [.15, -.004, .98], [.21, -.008, 1.02]], L, { ...q, th: .028, col }); return S.done();
}
function scutes(o, rows, kind) { // the pattern of the shell. t runs from head to tail, x from the middle line (0) to the rim (1)
  const top = rgb(o.top), alt = rgb(o.alt), seam = rgb(o.seam), belly = rgb(o.belly), edge = rgb(o.edge); return (t, v) => { if (v < .46) return dim(belly, .95 + .1 * noise2(t * 20, v * 20)); const x = sin(v * Math.PI), n = fb(t * 13, x * 10); if (kind === 2) { const r = min(abs(x - .02), abs(x - .32), abs(x - .60), abs(x - .85)); let k = mix3(top, alt, n); k = mix3(k, seam, .8 * smooth(.05, .01, r)); return mix3(k, rgb(0xd9d9d6), .75 * smooth(.70, .78, noise2(t * 70, x * 40))); }
    const u = t * rows, c = floor(u), z = u - c, mid = .30 + .06 * sin(z * Math.PI), lat = u + .5, l = lat - floor(lat), line = min(x < mid ? min(z, 1 - z) * .5 : 1, abs(x - mid) * 1.6, x > mid && x < .82 ? min(l, 1 - l) * .5 : 1, x > .82 ? min((u * 2.4) % 1, 1 - (u * 2.4) % 1) * .3 : 1, abs(x - .82) * 1.6); const cx = x < mid ? z - .5 : l - .5, cy = x < mid ? x * 1.4 : x - .56, a = Math.atan2(cy, cx), ray = noise2(a * 3.5 + c * 7 + (x < mid ? 0 : 31), hypot(cx, cy) * 1.5);
    let k = mix3(top, alt, smooth(.35, .7, ray)); if (!kind) k = mix3(k, edge, .45 * smooth(.62, .78, ray)); k = mix3(k, seam, .85 * smooth(.045, .012, line)); k = mix3(k, edge, .5 * smooth(.95, 1, x)); return dim(k, .85 + .3 * n); };
}
const K = {
  // Cichlids of Lake Niassa: short, deep and flat from side to side, one long fin along the back. How they are coloured: research/lago.json
  cichlid: CICHLID({ L: .24, back: 0x16264f, side: 0x1f4c9a, belly: 0x101a38, fin: 0x2b5fae, edge: 0xe8f0f4, blaze: 0xeaf2f6 }),
  cichlid_copper: CICHLID({ L: .22, back: 0x4a5a63, side: 0xc0763a, belly: 0x8f5a34, fin: 0x54789a, edge: 0xf2d9a0 }),
  cichlid_hen: CICHLID({ L: .20, back: 0x8a8a72, side: 0xc9c8b4, belly: 0xe9e8dc, fin: 0xbdbba6, spots: 0x4e4c40 }),
  mbuna_blue: CICHLID({ L: .13, back: 0x2f6fd0, side: 0x5aa2ea, belly: 0x7fb6ea, fin: 0x9cc8f0, bars: 0x14204a }),
  mbuna_gold: CICHLID({ L: .12, back: 0xd9a21f, side: 0xf2c53a, belly: 0xf6dc86, fin: 0xf3cf5a, line: 0x2a2118 }),
  // Otter: long and low in the water, a flat head and a thick tail
  otter: { L: 1.1, mode: 0, clear: 9, rough: .3, plain: 1, stiff: .3, low: .10, tex: [128, 64],
    shape(d) { const S = new Shape(), L = this.L, p = curve([[0, .045, .036, .012], [.025, .082, .062, .014], [.07, .108, .086, .014], [.115, .108, .086, .010], [.16, .104, .088, .002], [.22, .118, .105, -.004], [.32, .142, .128, -.008], [.44, .15, .132, -.010], [.54, .128, .115, -.012], [.61, .088, .082, -.016], [.70, .062, .056, -.022], [.84, .042, .036, -.030], [.95, .022, .020, -.036], [1, .008, .008, -.038]]); S.loft(p, L, d ? 36 : 12, d ? 18 : 8); return S.done(); },
    paint() { const back = rgb(0x4a3222), low = rgb(0x6e5038), pale = rgb(0xe0cda8), dark = rgb(0x120d0a); return (t, v) => { const n = fb(t * 40, v * 14); let k = mix3(low, back, smooth(.3, .6, v + (n - .5) * .2)); k = mix3(k, pale, smooth(.36, .24, v) * smooth(.25, .19, t) * (.6 + .5 * smooth(.45, .6, noise2(t * 70, v * 14)))); k = mix3(k, dark, max(smooth(.014, .006, t), spot(t, v, .052, .66, .008, .035))); return dim(k, .88 + .24 * n); }; } },
  // Whale shark: 5.4 to 8.7 m long off Tofo. A broad flat head with the mouth right at the front, ridges down the flanks, and the white spots and bars that tell one from another
  whale_shark: { L: 7.2, mode: 1, clear: 26, rough: .5, plain: 1, tex: [1024, 320],
    shape(d) { const S = new Shape(), L = this.L, p = curve([[0, .085, .020, .004], [.008, .128, .040, .003], [.03, .158, .066, .001], [.07, .172, .090, -.002], [.13, .176, .112, -.004], [.20, .180, .130, -.004], [.29, .176, .142, -.002], [.38, .160, .140, 0], [.48, .132, .124, .002], [.58, .100, .102, .004], [.67, .072, .078, .005], [.75, .052, .058, .006], [.81, .044, .042, .006], [.86, .030, .034, .007], [.90, .012, .028, .010], [.93, .004, .018, .012]]); S.loft(p, L, d ? 54 : 13, d ? 34 : 10, { t1: .93, sq: .35 });
      const q = { ns: d ? 11 : 3, nu: d ? 5 : 3 }, b = rgb(0x3d5562), dot = rgb(0xdfe8e6), low = rgb(0xd5dad6), speck = (s, u, m) => { const h = noise2(s * 9 + m, u * 5 + m * 3); return mix3(b, dot, smooth(.70, .78, h) * .85 * smooth(1, .85, s)); }, g = (s, u) => speck(s, u, 3), two = (s, u, side) => side > 0 ? speck(s, u, 11) : mix3(low, b, smooth(.7, 1, s) * .7);
      S.fin([[0, .055, .435], [0, .095, .475], [0, .128, .515], [0, .148, .548]], [[0, .055, .585], [0, .080, .562], [0, .112, .562], [0, .146, .570]], L, { ...q, th: .026, col: g });
      S.fin([[.075, -.030, .235], [.135, -.046, .290], [.195, -.062, .360], [.235, -.070, .430]], [[.075, -.034, .355], [.120, -.048, .368], [.175, -.063, .400], [.228, -.071, .442]], L, { ...q, th: .024, pair: true, col: two });
      S.fin([[0, .018, .815], [0, .078, .875], [0, .150, .945], [0, .205, 1.0]], [[0, .010, .915], [0, .068, .938], [0, .138, .978], [0, .200, 1.012]], L, { ...q, th: .018, col: g }); S.fin([[0, .0, .820], [0, -.045, .855], [0, -.095, .905]], [[0, .012, .915], [0, -.035, .915], [0, -.092, .922]], L, { ...q, th: .018, col: g });
      const m = { ...q, ns: d ? 5 : 2 }; S.fin([[0, .034, .690], [0, .058, .722]], [[0, .034, .748], [0, .054, .750]], L, { ...m, th: .014, col: g }); S.fin([[0, -.026, .705], [0, -.052, .735]], [[0, -.026, .755], [0, -.050, .760]], L, { ...m, th: .014, col: g }); S.fin([[.030, -.044, .560], [.066, -.068, .605]], [[.030, -.044, .630], [.060, -.068, .640]], L, { ...m, th: .014, pair: true, col: two }); return S.done(); },
    paint() { const back = rgb(0x3a5260), side = rgb(0x4e6a78), belly = rgb(0xe6e9e4), dot = rgb(0xeef4f0), dark = rgb(0x14191c), R = makeRng(77), D = []; // the pattern: pale bars from side to side, and between them rows of spots; small and crowded on the head, larger down the back
      for (let c = 0; c < 30; c++) { const t = .150 + c * .0262; for (let r = 0; r < 9; r++) { const v = .50 + r * .058 + (R() - .5) * .014; if (v > 1.01) continue; D.push([t + (R() - .5) * .006 + (r % 2) * .004, v, (.0046 + .0018 * R()) * (1 - .35 * t), (.0165 + .006 * R()) * (1 - .1 * t)]); } }
      for (let i = 0; i < 360; i++) { const t = .010 + R() * .135, v = .52 + R() * .48; if (D.some((q, k) => k > 260 && abs(q[0] - t) < .0062 && abs(q[1] - v) < .026)) continue; D.push([t, v, .0021 + .0012 * R(), .0085 + .004 * R()]); }
      const B = Array.from({ length: 64 }, () => []); D.forEach(q => { for (let k = max(0, floor((q[0] - .012) * 64)); k <= min(63, floor((q[0] + .012) * 64)); k++) B[k].push(q); });
      return (t, v) => { const n = fb(t * 30, v * 8); let k = mix3(side, back, smooth(.55, .9, v + (n - .5) * .15)); const bar = abs(((t - .137) / .0524) % 1 - .5) * 2, wob = (noise2(t * 40, v * 14) - .5) * .5; if (t > .137 && t < .86) k = mix3(k, dot, .62 * smooth(.86, .97, bar + wob * .12) * smooth(.52, .60, v) * (.55 + .45 * smooth(.35, .55, noise2(t * 23, v * 9 + 4)))); // the bars
        const ridge = min(abs(v - .62 - .02 * sin(t * 6)), abs(v - .76), abs(v - .90)); k = dim(k, 1 + .16 * smooth(.012, .002, ridge) - .10 * smooth(.012, .024, ridge) * smooth(.04, .026, ridge));
        let w = 0; for (const q of B[clamp(floor(t * 64), 0, 63)]) { const e = ((t - q[0]) / q[2]) ** 2 + ((v - q[1]) / q[3]) ** 2; if (e < 1.7) w = max(w, smooth(1.55, .55, e)); } k = mix3(k, dot, w * .96);
        k = mix3(belly, k, smooth(.400, .455, v + (noise2(t * 60, 3) - .5) * .04)); for (let i = 0; i < 5; i++) k = mix3(k, dark, .7 * smooth(.0030, .0008, abs(t - .165 - i * .0125 - (v - .5) * .01)) * smooth(.36, .42, v) * smooth(.64, .57, v)); k = mix3(k, dark, spot(t, v, .028, .50, .0032, .020)); k = mix3(k, dark, .85 * smooth(.012, .004, t) * smooth(.40, .47, v) * smooth(.62, .55, v)); return dim(k, .94 + .12 * n); }; } },
  // Reef manta ray: about 3.5 to 4 m from wing tip to wing tip, black above with pale shoulders, two rolled horns in front of the mouth
  manta_ray: { L: 1.75, mode: 3, clear: 24, rough: .45, plain: 1, span: 1.12, tex: [320, 256],
    shape(d) { const S = new Shape(), L = this.L, p = curve([[0, .30, .070, .004], [.02, .40, .092, .004], [.06, .47, .118, .004], [.11, .62, .142, .005], [.18, .92, .165, .006], [.27, 1.30, .176, .006], [.37, 1.68, .172, .005], [.46, 1.98, .156, .004], [.53, 2.18, .140, .003], [.575, 2.24, .128, .003], [.61, 2.04, .120, .002], [.65, 1.62, .110, .002], [.70, 1.16, .098, .001], [.76, .74, .084, 0], [.83, .44, .068, 0], [.91, .25, .054, 0], [1, .09, .040, 0]]); S.loft(p, L, d ? 46 : 13, d ? 44 : 14, { lens: 1.35, nose: .45, ease: 1.15 });
      const c = rgb(0x1a1e22), e = rgb(0x2a3036), q = { ns: d ? 8 : 3, nu: d ? 5 : 3, nose: .45 }; S.fin([[.135, .004, .045], [.142, .000, -.03], [.128, -.014, -.10], [.108, -.030, -.155]], [[.200, .004, .055], [.205, -.004, -.015], [.180, -.020, -.085], [.140, -.034, -.148]], L, { ...q, th: .060, pair: true, col: s => mix3(c, e, s) });
      const tail = curve([[.96, .055, .036, 0], [1.1, .030, .026, 0], [1.4, .017, .017, 0], [1.75, .010, .010, 0], [2.05, .004, .004, 0]]); S.loft(tail, L, d ? 12 : 4, d ? 8 : 4, { t0: .96, t1: 2.05, nose: .45, tint: c }); S.fin([[0, .020, .955], [0, .042, .985]], [[0, .018, 1.02], [0, .040, 1.02]], L, { ns: d ? 4 : 2, nu: 3, nose: .45, th: .02, col: () => c }); S.fin([[.05, 0, .86], [.115, -.004, .925], [.13, -.008, .97]], [[.04, 0, 1.0], [.09, -.004, 1.02], [.115, -.008, 1.0]], L, { ns: d ? 5 : 2, nu: 3, nose: .45, th: .02, pair: true, col: () => c }); return S.done(); },
    paint() { const top = rgb(0x1b2025), hi = rgb(0x2c343b), pale = rgb(0xd7dde0), belly = rgb(0xeceeea), dark = rgb(0x101316); return (t, v) => { const x = sin(v * Math.PI), n = fb(t * 9, x * 8); if (v < .47) { const y = x; let k = belly; k = mix3(k, dark, .85 * smooth(.86, .97, x) * smooth(.3, .5, t)); for (let i = 0; i < 5; i++) for (const o of [0]) k = mix3(k, dark, .55 * smooth(.006, .002, abs(t - .24 - i * .035 - (y - .12) * .2)) * smooth(.05, .08, y) * smooth(.24, .2, y)); return mix3(k, dark, .8 * spot(t, y, .52, .10, .02, .05) + .6 * spot(t, y, .60, .04, .015, .03)); }
        let k = mix3(top, hi, smooth(.35, .8, n) * .8); const wing = .16 + x * .20, sh = smooth(.0, .035, t - wing + (n - .5) * .03) * smooth(.15, .02, t - wing + (n - .5) * .06) * smooth(.10, .20, x + (n - .5) * .05) * smooth(.66, .40, x); k = mix3(k, pale, sh * .92); /* the shoulders: a pale hook each side, a black T between them */ k = mix3(k, pale, .35 * smooth(.965, .995, x) * smooth(.5, .6, t)); return mix3(k, dark, .8 * spot(t, x, .035, .85, .012, .06)); }; } },
  // Smalleye stingray: the largest of the marine stingrays, more than two metres across, rows of white spots on a brown back
  smalleye_stingray: { L: 1.7, mode: 3, clear: 24, rough: .5, plain: 1, span: .66, tex: [224, 176],
    shape(d) { const S = new Shape(), L = this.L, p = curve([[0, .06, .014, 0], [.03, .28, .034, 0], [.09, .60, .062, .002], [.18, .94, .092, .006], [.29, 1.18, .116, .009], [.39, 1.30, .122, .009], [.48, 1.27, .118, .008], [.60, 1.06, .106, .006], [.72, .78, .088, .004], [.84, .48, .070, .002], [.93, .26, .054, 0], [1, .12, .042, 0]]); S.loft(p, L, d ? 36 : 11, d ? 38 : 12, { lens: .8, nose: .45 });
      const tail = curve([[.93, .10, .05, 0], [1.05, .085, .046, 0], [1.3, .055, .036, 0], [1.6, .030, .024, 0], [1.9, .008, .008, 0]]), c = rgb(0x4c4238); S.loft(tail, L, d ? 12 : 4, d ? 8 : 4, { t0: .93, t1: 1.9, nose: .45, tint: c }); S.fin([[.05, 0, .88], [.13, -.005, .95], [.15, -.01, 1.0]], [[.04, 0, 1.02], [.1, -.005, 1.05], [.13, -.01, 1.03]], L, { ns: d ? 5 : 2, nu: 3, nose: .45, th: .02, pair: true, col: () => c }); return S.done(); },
    paint() { const top = rgb(0x6b5d4d), hi = rgb(0x86775f), belly = rgb(0xe9e6dc), w = rgb(0xf0ede0), dark = rgb(0x2c251e), R = makeRng(5), D = []; for (const x0 of [.06, .24]) for (let i = 0; i < 15; i++) D.push([.18 + i * .046, x0 + (x0 > .1 ? .22 * sin((i + 1) / 16 * Math.PI) : 0) + (R() - .5) * .02, .010 + .004 * R()]); return (t, v) => { if (v < .47) return belly; const x = sin(v * Math.PI), n = fb(t * 10, x * 9); let k = mix3(top, hi, smooth(.35, .75, n) * .8); k = mix3(k, dark, .45 * smooth(.9, 1, x)); for (const q of D) { const e = ((t - q[0]) / q[2]) ** 2 + ((x - q[1]) / (q[2] * .85)) ** 2; if (e < 1.6) k = mix3(k, w, smooth(1.5, .6, e)); } return mix3(k, dark, .8 * spot(t, x, .20, .10, .010, .02)); }; } },
  // Turtles: a shell, a head, long front flippers that row (mode 4)
  green_turtle: { L: 1.25, mode: 4, clear: 24, rough: .45, plain: 1, tex: [224, 192], tone: { fin: 0x5c5a3c, edge: 0xb9b083, top: 0x5b5c38, alt: 0x7d6f3f, seam: 0xb4a878, belly: 0xe6dfbd, head: 0x5a5a3e }, shape(d) { return turtle(this, d); }, paint() { return scutes(this.tone, 5, 0); } },
  loggerhead_turtle: { L: 1.3, mode: 4, clear: 24, rough: .5, plain: 1, tex: [224, 192], big: 1.35, tone: { fin: 0x86603a, edge: 0xd0aa6c, top: 0x7a4c2a, alt: 0x94633a, seam: 0xbf8f58, belly: 0xe3cf98, head: 0x8a6238 }, shape(d) { return turtle(this, d); }, paint() { return scutes(this.tone, 5, 1); } },
  leatherback_turtle: { L: 2.1, mode: 4, clear: 26, rough: .35, plain: 1, tex: [224, 192], soft: 1, tone: { fin: 0x23292d, edge: 0x3a4348, top: 0x20262a, alt: 0x2b3338, seam: 0x59646a, belly: 0xc3c0bd, head: 0x262c30 }, shape(d) { return turtle(this, d); }, paint() { return scutes(this.tone, 0, 2); } },
  // Indo-Pacific bottlenose dolphin: plain grey, a clear cape, a longer beak than its cousin's
  bottlenose_dolphin: { L: 2.45, mode: 0, clear: 18, rough: .2, tex: [224, 80],
    shape(d) { const S = new Shape(), L = this.L, p = curve([[0, .012, .012, -.021], [.035, .025, .025, -.02], [.065, .034, .034, -.018], [.082, .058, .068, -.007], [.12, .102, .115, .001], [.2, .146, .160, .003], [.32, .174, .190, .002], [.42, .176, .194, 0], [.55, .146, .168, .002], [.7, .083, .116, .004], [.85, .033, .062, .003], [.95, .020, .030, 0], [1, .012, .010, 0]]); S.loft(p, L, d ? 40 : 10, d ? 22 : 8, {}); DOLPHIN_FINS(S, L, d, { fin: 0x434b52, low: 0x4c545a }); return S.done(); },
    paint() { const back = rgb(0x3b434a), side = rgb(0x6d767b), belly = rgb(0xc3c2ba), dark = rgb(0x23282c), cape = curve([[0, .56], [.10, .60], [.25, .60], [.42, .54], [.55, .56], [.70, .66], [.85, .80], [1, .88]]), o = []; return (t, v) => { const n = fb(t * 40, v * 10); let k = mix3(belly, side, smooth(.20, .40, v + (n - .5) * .08)); k = mix3(k, back, smooth(cape(t, o)[0] - .06, cape(t, o)[0] + .08, v + (n - .5) * .05)); k = mix3(k, dark, max(spot(t, v, .112, .53, .008, .045), .6 * smooth(.014, 0, abs(v - .49)) * smooth(.105, .09, t))); return dim(k, .92 + .16 * n); }; } },
  // Dugong: up to three metres, a smooth barrel without a fin on the back, paddles in front, the tail of a dolphin, and a wide muzzle that hangs down to the sea grass
  dugong: { L: 2.7, mode: 0, clear: 22, rough: .55, plain: 1, tex: [256, 112],
    shape(d) { const S = new Shape(), L = this.L, p = curve([[0, .066, .058, -.046], [.012, .096, .092, -.046], [.04, .114, .118, -.036], [.075, .112, .124, -.020], [.115, .118, .132, -.008], [.16, .144, .158, -.002], [.23, .196, .204, .002], [.33, .238, .240, .003], [.44, .240, .240, .002], [.55, .206, .210, .003], [.67, .146, .158, .005], [.79, .086, .106, .006], [.89, .048, .070, .003], [.95, .030, .040, .001], [1, .016, .012, 0]]);
      S.loft(p, L, d ? 44 : 11, d ? 24 : 8, {}); const q = { ns: d ? 9 : 3, nu: d ? 5 : 3 }, c = rgb(0x5f594f), e = rgb(0x7a7266), col = (s, u) => mix3(c, e, .6 * noise2(s * 7 + 3, u * 5) + .3 * smooth(.8, 1, s));
      S.fin([[.050, -.050, .205], [.098, -.080, .235], [.138, -.104, .290], [.152, -.114, .345]], [[.050, -.054, .272], [.086, -.084, .305], [.114, -.104, .345], [.138, -.114, .366]], L, { ...q, th: .026, pair: true, round: .5, col });
      S.fin([[0, 0, .900], [.050, 0, .938], [.105, 0, .985], [.150, 0, 1.045]], [[0, 0, 1.000], [.046, 0, 1.022], [.096, 0, 1.040], [.150, 0, 1.062]], L, { ...q, th: .020, pair: true, col }); return S.done(); },
    paint() { const back = rgb(0x69625a), side = rgb(0x7e766a), belly = rgb(0xa89d8d), dark = rgb(0x2a2622), pale = rgb(0xb8ae9e), R = makeRng(41), M = Array.from({ length: 16 }, () => { const t = .24 + .6 * R(), v = .66 + .32 * R(); return [t, v, .02 + .05 * R(), (R() - .5) * .10]; }); // old scars along the back
      return (t, v) => { const n = fb(t * 26, v * 9); let k = mix3(belly, side, smooth(.22, .46, v + (n - .5) * .12)); k = mix3(k, back, smooth(.55, .82, v + (n - .5) * .2)); k = mix3(k, rgb(0x8d8478), .7 * smooth(.075, .02, t)); for (const [a, b, l, m] of M) { const u = (t - a) / l; if (u > 0 && u < 1) k = mix3(k, pale, .55 * smooth(.012, .004, abs(v - b - m * u))); }
        k = mix3(k, dark, .85 * max(spot(t, v, .088, .62, .0045, .022), spot(t, v, .010, .93, .006, .035))); return dim(k, .90 + .20 * n); }; } },
  humpback_dolphin: { L: 2.55, mode: 0, clear: 15, rough: .24, tex: [192, 64],
    shape(d) { const S = new Shape(), L = this.L, p = curve([[0, .012, .013, -.02], [.04, .024, .025, -.02], [.08, .032, .033, -.018], [.102, .058, .066, -.006], [.15, .1, .115, .002], [.25, .15, .165, .002], [.36, .17, .192, .004], [.42, .172, .208, .011], [.49, .162, .212, .016], [.57, .142, .178, .009], [.72, .08, .115, .003], [.86, .034, .062, .002], [.95, .02, .03, 0], [1, .012, .01, 0]]); S.loft(p, L, d ? 38 : 10, d ? 20 : 8);
      const q = { ns: d ? 7 : 3, nu: d ? 5 : 3 }, c = rgb(0x4d5051), tip = rgb(0xa5a39c); S.fin([[0, .085, .38], [0, .118, .425], [0, .130, .46]], [[0, .085, .60], [0, .116, .555], [0, .128, .53]], L, { ...q, th: .06, round: .2, col: () => c }); S.fin([[0, .115, .455], [0, .142, .49], [0, .165, .525]], [[0, .115, .54], [0, .14, .532], [0, .164, .538]], L, { ...q, th: .02, col: s => mix3(c, tip, s * .9) });
      S.fin([[.045, -.045, .245], [.09, -.075, .285], [.118, -.095, .345]], [[.045, -.045, .315], [.082, -.074, .345], [.108, -.094, .368]], L, { ...q, th: .02, pair: true, col: () => dim(c, .9) }); S.fin([[0, 0, .925], [.05, 0, .955], [.095, 0, .988], [.118, 0, 1.025]], [[0, 0, 1], [.045, 0, 1.006], [.088, 0, 1.014], [.118, 0, 1.034]], L, { ...q, th: .017, pair: true, col: () => c }); return S.done(); },
    paint() { const back = rgb(0x4a4d4e), side = rgb(0x666867), belly = rgb(0xaeaca2), dark = rgb(0x2c3032), pale = rgb(0xa7a6a0); return (t, v) => { const n = fb(t * 30, v * 9); let k = mix3(belly, side, smooth(.22, .5, v + (n - .5) * .12)); k = mix3(k, back, smooth(.5, .82, v + (n - .5) * .1)); k = mix3(k, dark, max(spot(t, v, .14, .52, .009, .05), .7 * smooth(.02, 0, abs(v - .46)) * smooth(.12, .1, t))); k = mix3(k, pale, .5 * smooth(.62, .72, noise2(t * 90, v * 9)) * smooth(.6, .9, v) * smooth(.3, .45, t)); return dim(k, .92 + .16 * n); }; } },
};

// ---------- swimming, in the vertex shader ----------
// aSw: phase of the tail beat, its amplitude (fractions of the length), bend (1/m: turning left for fish, arching down for dolphins), brightness
const FLEX = /* glsl */`
attribute vec4 aSw; uniform float uL;
vec3 flexD(vec3 p, out vec3 g) { // offset of a point, and the slope of that offset along the body
  float zz = p.z / uL, ph = aSw.x, A = aSw.y * uL; g = vec3(0.);
#if MODE == 0
  float e = max(.22 - zz, 0.) / .8, s = sin(ph + zz * 3.2), c = cos(ph + zz * 3.2), h = max(zz - .1, 0.); g.y = A * (-2. * e / .8 * s + e * e * 3.2 * c) / uL - A * .5 * c / uL * step(.1, zz) - aSw.z * p.z; return vec3(0., A * e * e * s - A * .5 * h * c - .5 * aSw.z * p.z * p.z, 0.);
#elif MODE == 1
  float e = .07 + 1.05 * pow(max(.40 - zz, 0.), 1.6), de = -1.68 * pow(max(.40 - zz, .0001), .6), a = ph + zz * 5.2, s = sin(a), c = cos(a); g.x = A * (de * s + e * 5.2 * c) / uL + aSw.z * p.z; return vec3(A * e * s + .5 * aSw.z * p.z * p.z, 0., 0.);
#elif MODE == 2
  float y = max(abs(p.y) / uL - .27, 0.), s = sin(ph - y * 2.6); return vec3(A * y * s * 2.4, 0., 0.);
#elif MODE == 4
  float zc = zz - .20, r = max(abs(p.x) / uL - .20, 0.), fr = smoothstep(-.14, .0, zc), s = sin(ph), c = cos(ph); g.y = 0.; return vec3(0., A * r * (fr * (3.2 * s + 1.0 * sin(ph * 1. - r * 5.)) - (1. - fr) * .9 * s), -A * r * fr * 2.2 * c + r * fr * -.25 * uL * (.5 + .5 * c) * .35);
#else
  float r = abs(p.x) / (SPAN * uL), tl = max(-.55 - zz, 0.), a = ph + zz * 3.4 - r * 1.1; g.y = A * r * r * 3.4 * cos(a) / uL; return vec3(tl * tl * uL * .35 * sin(ph * .5 + zz * 2.), A * r * r * sin(a) + A * r * r * .25, 0.);
#endif
}`;
// how much of the light from below gets out through the waves at a point of the surface: the rest is sky and glitter. at: world xz where the line of sight meets the sea
const VEIL = `uniform vec3 uAnchor;
${SEA_GLSL}
float veil(vec3 w, vec3 cam) { vec3 V = normalize(cam - w); vec2 at = w.xz + (cam.xz - w.xz) * clamp(-w.y / max(cam.y - w.y, .1), 0., 1.); Sea s = sea(at - uAnchor.xz, 1.); vec3 n = normalize(vec3(-s.slope.x, 1., -s.slope.y)); float nv = max(dot(n, V), .02), rough = sqrt(s.var), fr = .02 + .98 * pow(1. - nv, 5.) / (1. + 22. * rough * (1. - nv));
  vec3 H = normalize(V + uSunDir); vec2 e = -H.xz / max(H.y, .05) - s.slope; float v2 = s.var * 2., p = exp(-dot(e, e) / v2) / (3.14159 * v2); return (1. - clamp(fr * 1.5, 0., .9)) / (1. + p * .06); }`;
let grain = null, seaU = null;
function material(k) {
  const m = new THREE.MeshPhysicalMaterial({ map: k.map, vertexColors: true, roughness: k.rough, metalness: 0, clearcoat: k.mode === 2 ? .3 : .6, clearcoatRoughness: .16 }), uL = { value: k.L }; m.defines = { ...m.defines, MODE: k.mode, SPAN: (k.span || .54).toFixed(3), PLAIN: k.plain || 0 };
  m.onBeforeCompile = s => { s.uniforms.uL = uL; s.uniforms.tCau = { value: grain ??= grainTile() }; Object.assign(s.uniforms, seaU ??= seaUniforms());
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vBri; varying float vUp;' + FLEX).replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n vec3 fgr, fof = flexD(position, fgr); objectNormal.z -= dot(fgr.xy, objectNormal.xy); objectNormal = normalize(objectNormal);').replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed += fof; vBri = aSw.w;')
      .replace('#include <defaultnormal_vertex>', '#include <defaultnormal_vertex>\n vUp = dot(transformedNormal, viewMatrix[1].xyz);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vBri; varying float vUp; uniform sampler2D tCau;')
      .replace('#include <fog_pars_fragment>', '#include <fog_pars_fragment>\n' + VEIL)
      .replace('#include <color_fragment>', `#include <color_fragment>
        { float sd = fract(vBri * 91.7); vec2 su = vMapUv + sd * vec2(3.1, 7.7); vec4 k1 = texture2D(tCau, su * vec2(.55, .10)), k2 = texture2D(tCau, su * vec2(.23, .31)); if (MODE < 2 && PLAIN == 0) { float sc = smoothstep(.030, .0, abs(k1.a - .5)) * smoothstep(.50, .64, k2.r) + .6 * smoothstep(.62, .75, k2.a) * smoothstep(.55, .7, k1.r); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * .6 + vec3(.13, .135, .13), sc * (.25 + .6 * fract(sd * 5.3))); } diffuseColor.rgb *= mix(vec3(1.05, 1., .93), vec3(.94, 1., 1.06), fract(sd * 3.7)); } // tooth rakes and old marks
        diffuseColor.rgb *= vBri; float under = smoothstep(.02, -.25, vWetY); diffuseColor.rgb *= mix(vec3(1.), mix(vec3(1.04, 1.04, 1.03), vec3(.66, .64, .62), smoothstep(-.1, .75, vUp)), under * float(MODE < 2 && PLAIN == 0)); if (PLAIN == 1) diffuseColor.rgb *= mix(1.22, .92, smoothstep(.1, .8, vUp) * under); // sunlight netted by the waves, sliding over the backs
        { vec2 q = vWetP.xz + uSunDir.xz * vWetY; float a = texture2D(tCau, q * .115 + uTimeW * .021).g, b = texture2D(tCau, q.yx * .134 - uTimeW * .017).g; diffuseColor.rgb *= 1. + under * smoothstep(-.1, .6, vUp) * (smoothstep(.12, .5, a * b * 1.5 + min(a, b) * .4) * 1.5 - .12) * smoothstep(-5., -.4, vWetY); if (under > 0.) diffuseColor.a *= mix(1., veil(vWetP, cameraPosition), under * .45); }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .95, under);')
      .replace('#include <clearcoat_normal_fragment_begin>', '#include <clearcoat_normal_fragment_begin>\n').replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat *= 1. - under;'); };
  m.customProgramCacheKey = () => 'tofo' + k.mode + (k.span || 0) + (k.plain || 0); wet(m, { clear: k.clear }); const patched = m.onBeforeCompile; // under water everything on one line of sight has nearly the same depth: spread it again, so that the roots of fins stay hidden inside the body
  m.onBeforeCompile = (s, r) => { patched(s, r); s.fragmentShader = s.fragmentShader.replace('exp(-path / uClear) * .92 * (1. - fr)', 'min(1., exp(-path / uClear) * 1.07) * (1. - fr)'); /* dark backs just under clear water stay dark */ s.vertexShader = s.vertexShader.replace('(.9 - min(.8, dW * .1))', '(1.1 - min(1., dW * .1 + .5 * dot(mat3(modelMatrix) * mat3(instanceMatrix) * transformed, normalize(ray))))'); }; return m;
}
// where the eye meets the surface: the same trick as wet(), so that things under water are not hidden by the flat sea
const LIFT = `vec4 lift(vec3 w, float bias) { vec3 ray = w - cameraPosition; float k = w.y < 0. ? cameraPosition.y / max(cameraPosition.y - w.y, .01) : 1.; k *= 1. - bias / max(length(ray) * k, 6.); vec4 q = projectionMatrix * viewMatrix * vec4(cameraPosition + ray * k, 1.), g = projectionMatrix * viewMatrix * vec4(w, 1.); g.z = q.z / q.w * g.w; return g; }`;
// the soft shadow on the sand: the animal's own outline from above, blurred, on a strip that bends with it
function shadowOf(k, geo) {
  const W = 64, H = 128, a = new Float32Array(W * H), p = geo.attributes.position.array, I = geo.index.array, box = [0, 0]; for (let i = 0; i < p.length; i += 3) { box[0] = max(box[0], abs(p[i])); box[1] = max(box[1], abs(p[i + 2])); } const w = box[0] * 2 * 1.5, h = box[1] * 2 * 1.3;
  const X = i => (p[i * 3] / w + .5) * W, Y = i => (p[i * 3 + 2] / h + .5) * H;
  for (let i = 0; i < I.length; i += 3) { const x0 = X(I[i]), y0 = Y(I[i]), x1 = X(I[i + 1]), y1 = Y(I[i + 1]), x2 = X(I[i + 2]), y2 = Y(I[i + 2]), A = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0); if (A > -1e-6) continue;
    for (let y = floor(min(y0, y1, y2)); y <= max(y0, y1, y2); y++) for (let x = floor(min(x0, x1, x2)); x <= max(x0, x1, x2); x++) { const u = x + .5, v = y + .5, e0 = (x1 - x0) * (v - y0) - (u - x0) * (y1 - y0), e1 = (x2 - x1) * (v - y1) - (u - x1) * (y2 - y1), e2 = (x0 - x2) * (v - y2) - (u - x2) * (y0 - y2); if (e0 <= .4 && e1 <= .4 && e2 <= .4) a[y * W + x] = 1; } }
  const b = new Float32Array(W * H), R = 2; for (let n = 0; n < 2; n++) for (const [src, dst, st, lim] of [[a, b, 1, W], [b, a, W, H]]) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let s = 0; const c = st === 1 ? x : y; for (let q = -R; q <= R; q++) if (c + q >= 0 && c + q < lim) s += src[y * W + x + q * st]; dst[y * W + x] = s / (2 * R + 1); }
  const d = new Uint8Array(W * H * 4); for (let i = 0; i < W * H; i++) d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = d[i * 4 + 3] = a[i] * 255; const t = new THREE.DataTexture(d, W, H); t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  const g = new THREE.PlaneGeometry(1, 1, 1, 14).rotateX(-Math.PI / 2), q = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < q.count; i++) { uv.setXY(i, q.getX(i) + .5, q.getZ(i) + .5); q.setX(i, q.getX(i) * w); q.setZ(i, q.getZ(i) * h); } g.deleteAttribute('normal');
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: true, defines: { MODE: k.mode === 1 ? 1 : 2, SPAN: '.54' }, uniforms: { ...seaUniforms(), fogDensity: { value: null }, fogColor: { value: new THREE.Color() }, uL: { value: k.L }, tS: { value: t } },
    vertexShader: `${FLEX}\n${LIFT} varying vec2 vQ; varying float vA; varying vec3 vW; uniform float uTime;\n#include <fog_pars_vertex>\nvoid main() { vec3 g, p = position + flexD(position, g) * float(MODE == 1); vec4 w = modelMatrix * instanceMatrix * vec4(p, 1.); vQ = uv; vA = aSw.w; vW = w.xyz;
      w.xz += vec2(sin(w.z * 1.3 + uTime * 1.9) + .6 * sin(w.x * 2.7 - uTime * 2.6), sin(w.x * 1.1 - uTime * 1.7) + .6 * sin(w.z * 2.3 + uTime * 2.9)) * .11; gl_Position = lift(w.xyz, 2.); vec4 mvPosition = viewMatrix * w;\n#include <fog_vertex>\n}`,
    fragmentShader: `varying vec2 vQ; varying float vA; varying vec3 vW; uniform sampler2D tS;\n#include <common>\n#include <fog_pars_fragment>\n${VEIL}\nvoid main() { float a = smoothstep(.02, .95, texture2D(tS, vQ).r) * vA; if (a < .004) discard; gl_FragColor = vec4(vec3(.012, .06, .062) * uSkyColor * 1.6, a * veil(vW, cameraPosition));\n#include <fog_fragment>\n}` });
  return { geo: g, mat: m };
}
// built once per species, in steps of a few milliseconds
const jobs = []; let warm = null;
const run = () => { const j = jobs.shift(); j?.(); };
function kit(name, now = false) {
  const k = K[name]; if (k.kit) return k.kit; const q = k.kit = { ready: false }, steps = [() => { k.map = skin(k.tex[0], k.tex[1], k.paint()); }, () => { q.lo = k.shape(0); }, () => { q.hi = quality.level ? k.shape(1) : k.shape(1); q.mat = material(k); }, () => { q.sh = shadowOf(k, q.lo); q.ready = true; }];
  if (now) steps.forEach(f => f()); else jobs.push(...steps); return q;
}

// ---------- the camera's view of things, once per frame ----------
const V = { t: -1, fr: new THREE.Frustum(), m: new THREE.Matrix4(), s: new THREE.Sphere(), eye: new THREE.Vector3(), dir: new THREE.Vector3(), k: 1, cam: null, sun: new THREE.Vector2() };
function look(cam, t) { V.cam = cam; if (V.t === t || !cam) return; V.t = t; V.fr.setFromProjectionMatrix(V.m.multiplyMatrices(cam.projectionMatrix, V.m.copy(cam.matrixWorld).invert())); V.eye.setFromMatrixPosition(cam.matrixWorld); cam.getWorldDirection(V.dir); V.k = cam.projectionMatrix.elements[5] * 540;
  const s = U.uSunDir.value, h = hypot(s.x, s.z), r = Math.asin(min(1, h / 1.34)), k = Math.tan(r) / max(h, .01); V.sun.set(-s.x * k, -s.z * k); } // refracted sunlight comes down at 45 degrees or steeper
const seen = (x, y, z, r) => { if (!V.cam) return true; V.s.center.set(x, y, z); V.s.radius = r; return V.fr.intersectsSphere(V.s); };

// ---------- a school: instances of one species round one place ----------
const fract_ = x => x - floor(x), M = new THREE.Matrix4(), Qn = new THREE.Quaternion(), Eu = new THREE.Euler(0, 0, 0, 'YXZ'), Ps = new THREE.Vector3(), Sc = new THREE.Vector3();
class School {
  constructor(name, group, cap, { shadows = true, near = 60 } = {}) {
    this.k = K[name]; const q = this.q = kit(name); this.L = this.k.L; this.group = group; const mk = (geo, mat, n, order) => { const g = geo.clone(), sw = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); sw.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aSw', sw); const m = new THREE.InstancedMesh(g, mat, n); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false; m.castShadow = m.receiveShadow = false; m.renderOrder = order; m.count = 0; m.sw = sw; group.add(m); return m; };
    this.near = min(cap, near); this.hi = mk(q.hi, q.mat, this.near, 210); this.lo = this.near < cap || cap > 1 ? mk(q.lo, q.mat, cap, 209) : null; this.sh = shadows ? mk(q.sh.geo, q.sh.mat, cap, 150) : null;
  }
  begin() { this.hi.count = 0; if (this.lo) this.lo.count = 0; if (this.sh) this.sh.count = 0; }
  // local x, z; y under the surface; yaw as rotation.y; pitch nose up; roll; size; bottom: depth of the sand (0: none)
  put(x, y, z, yaw, pitch, roll, size, ph, amp, bend, bri = 1, bottom = 0, fat = .93 + .16 * fract_(bri * 37.7)) { // bri: brightness, different for each animal, from which its girth and its scars follow
    const g = this.group.position, L = this.L * size, wx = g.x + x, wz = g.z + z; if (!seen(wx, y, wz, L * 1.2 + bottom)) return false; const px = V.cam ? L * V.k / max(1, hypot(wx - V.eye.x, y - V.eye.y, wz - V.eye.z)) : 999; if (px < .8) return false;
    const m = px > 42 && this.hi.count < this.near || !this.lo ? this.hi : this.lo, i = m.count; if (i < m.instanceMatrix.count) { m.count++; Eu.set(-pitch, yaw, roll); M.compose(Ps.set(x, y, z), Qn.setFromEuler(Eu), Sc.set(size * fat, size * fat, size)); M.toArray(m.instanceMatrix.array, i * 16); const a = m.sw.array, j = i * 4; a[j] = ph; a[j + 1] = amp; a[j + 2] = bend; a[j + 3] = bri; }
    if (this.sh && bottom > 0 && y > -bottom) { const s = this.sh, n = s.count++, h = bottom + y, w = size * (1 + .10 * h); Eu.set(0, yaw, 0); M.compose(Ps.set(x + V.sun.x * h, -bottom, z + V.sun.y * h), Qn.setFromEuler(Eu), Sc.set(w, 1, w)); M.toArray(s.instanceMatrix.array, n * 16); const a = s.sw.array, j = n * 4; a[j] = ph; a[j + 1] = amp; a[j + 2] = bend; a[j + 3] = .62 / (1 + .16 * h) * Math.exp(-bottom * 1.1 / this.k.clear); }
    return px;
  }
  end() { for (const m of [this.hi, this.lo, this.sh]) if (m) { m.visible = m.count > 0; if (m.count) { m.instanceMatrix.clearUpdateRanges(); m.instanceMatrix.addUpdateRange(0, m.count * 16); m.sw.clearUpdateRanges(); m.sw.addUpdateRange(0, m.count * 4); m.instanceMatrix.needsUpdate = m.sw.needsUpdate = true; } } }
}

// ---------- white water ----------
// torn patches of froth: made ragged by three sizes of noise, stretched along the way the animal went, and eaten away from the thin parts first
const NF = 420; let froth = null;
function makeFroth(scene) {
  const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), A = (n) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(NF * 4).fill(-1e4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; }; g.index = q.index; g.setAttribute('position', q.attributes.position); const a = A('aP'), b = A('aS'); g.instanceCount = NF;
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: true, uniforms: { fogDensity: { value: null }, fogColor: { value: new THREE.Color() }, tG: { value: grainTile() }, uTime: U.uTime, uSunColor: U.uSunColor, uSkyColor: U.uSkyColor, uSunDir: U.uSunDir }, vertexShader: `attribute vec4 aP, aS; varying vec2 vQ, vW; varying float vU, vO; uniform float uTime; ${LIFT}
    #include <fog_pars_vertex>
    void main() { float a = uTime - aP.w, u = a / max(aS.z, .01); if (u < 0. || u > 1.) { gl_Position = vec4(2., 2., 2., 1.); return; } float gr = 1. + .7 * sqrt(u), c = cos(aP.z), s = sin(aP.z); vec2 q = position.xz * aS.yx * gr; vec4 w = vec4(aP.x + q.x * c + q.y * s, .04, aP.y - q.x * s + q.y * c, 1.); vQ = position.xz; vW = q + fract(aP.w * vec2(7.31, 3.77)) * 50.; vU = u; vO = aS.w; gl_Position = lift(w.xyz, 2.97); vec4 mvPosition = viewMatrix * w;
      #include <fog_vertex>
    }`, fragmentShader: `varying vec2 vQ, vW; varying float vU, vO; uniform sampler2D tG; uniform vec3 uSunColor, uSkyColor, uSunDir;
    #include <common>
    #include <fog_pars_fragment>
    void main() { vec4 a = texture2D(tG, vW / 7.3); vec2 q1 = mat2(.80, .60, -.60, .80) * (vW + (a.rb - .5) * 1.7), q2 = mat2(.52, -.854, .854, .52) * (vW + (a.br - .5) * .9); vec4 b = texture2D(tG, q1 / 3.1 + .4), c = texture2D(tG, q2 / 1.13); float r = length(vQ), d = 1. - r + (a.r - .5) * 1.2 + (b.r - .5) * .95 - vU * .95; if (d < .01) discard;
      float lace = 1. - smoothstep(.0, .20 + .25 * d, abs(b.r - .5 + (c.r - .5) * .35)), curd = smoothstep(.16, .85, d * .62 + (c.r - .5) * .8 + (c.b - .5) * .35 + lace * (.18 + .30 * vU) - .12 - .25 * vU), air = smoothstep(0., .45, d) * .42 * (1. - vU * .6); // curds of white over water milky with bubbles
      vec3 L = uSunColor * (uSunDir.y * .8 + .14) + uSkyColor * .92; float al = max(curd * (1. - vU * vU) * .94, air * .7) * vO * smoothstep(1., .6, r); gl_FragColor = vec4(L * mix(vec3(.15, .28, .30), vec3(.80, .83, .84) * (.72 + .4 * c.r + .15 * b.r), curd / max(curd + air * .5, .001)), al);
      #include <fog_fragment>
    }` }); const f = new THREE.Mesh(g, m); f.frustumCulled = false; f.renderOrder = 305; f.visible = false; scene.add(f); let n = 0, dirty = false, till = 0;
  return froth = { mesh: f, add(x, z, len, wid, life, yaw, op) { const i = n++ % NF * 4, t = U.uTime.value; a.array[i] = x; a.array[i + 1] = z; a.array[i + 2] = yaw; a.array[i + 3] = t; b.array[i] = len; b.array[i + 1] = wid; b.array[i + 2] = life; b.array[i + 3] = op; dirty = true; till = max(till, t + life); }, update() { if (dirty) { a.needsUpdate = b.needsUpdate = true; dirty = false; } f.visible = till > U.uTime.value; } };
}
export const foam = (x, z, len, wid, life, yaw, op) => { const k = V.cam ? clamp(hypot(x - V.eye.x, V.eye.y, z - V.eye.z) / V.k / .3, 1, 2.1) : 1; froth?.add(x, z, len * k, wid * k, life, yaw, op); }; // a little larger to the naked eye, so that a pod can be found
let tokens = 60, tokT = 0;
function spray(fx, x, z, yaw, { n = 12, up = 2.5, along = 1, r = .3, size = .22, op = .55, life = .7, wide = .5 }) { // droplets thrown up and forward along the way it goes
  const px = V.cam ? hypot(x - V.eye.x, V.eye.y, z - V.eye.z) / V.k : .01, far = clamp(px / .035, .3, 3.2), few = clamp(far, .45, 4); n = max(3, n * 1.4 * [.4, .7, 1][quality.level] / few) | 0; // zoomed in: many fine drops; far off: a few big puffs
  if (tokens < n) return; tokens -= n; const sx = sin(yaw), sz = cos(yaw), R = Math.random;
  for (let i = 0; i < n; i++) { const a = R() * TAU, q = sqrt(R()) * r, v = up * (.35 + .75 * R()), f = along * (.3 + .9 * R()), l = (R() - .5) * wide * 2; fx.drop(x + cos(a) * q, .02, z + sin(a) * q, sx * f + sz * l, v, sz * f - sx * l, life * (.6 + .7 * R()), size * .35 * far, size * (.7 + 1.5 * R() * R()) * far, op * (.6 + .4 * R()), 9.8, R() * .08); }
}

// a heavy body meets the sea: a ragged crown, a column of torn water in the middle, mist that hangs, and a wide field of froth
function crash(fx, x, z, yaw, r, h, amount = 1) {
  const R = Math.random, px = V.cam ? hypot(x - V.eye.x, V.eye.y, z - V.eye.z) / V.k : .01, far = clamp(px / .03, .8, 5), n = [70, 130, 230][quality.level] * amount / sqrt(far) | 0;
  for (let i = 0; i < n; i++) { const a = R() * TAU, k = R(), q = r * (.35 + .75 * sqrt(k)), v = sqrt(19.6 * h) * (i % 3 ? .25 + .6 * R() : .5 + .55 * R()), o = i % 3 ? .5 : .16; fx.drop(x + cos(a) * q, .05, z + sin(a) * q, cos(a) * v * o + sin(yaw) * 1.2, v, sin(a) * v * o + cos(yaw) * 1.2, .5 + v * .16 + R() * .3, .06 * far, (.12 + .3 * R() * R()) * far, .9, 9.8, R() * .16); }
  for (let i = 0; i < n / 5; i++) { const a = R() * TAU, q = r * R(); fx.drop(x + cos(a) * q, .3 + R() * h * .5, z + sin(a) * q, cos(a), 1 + R() * h * .6, sin(a), 1.4 + R() * 1.6, r * .3, r * (.8 + R()), .16, 1.6, .08 + R() * .2); }
  foam(x, z, r * 2.4, r * 1.9, 9, yaw, 1); for (let i = 0; i < 7; i++) { const a = R() * TAU, q = r * (.8 + 1.3 * R()); foam(x + cos(a) * q, z + sin(a) * q, r * (.7 + .8 * R()), r * (.4 + .5 * R()), 3 + R() * 6, a, .95); }
}

// ---------- bottlenose dolphins ----------
const hermite = (p0, m0, p1, m1, T, x, o) => { const t = x / T, t2 = t * t, t3 = t2 * t; o[0] = (2 * t3 - 3 * t2 + 1) * p0 + (t3 - 2 * t2 + t) * T * m0 + (3 * t2 - 2 * t3) * p1 + (t3 - t2) * T * m1; o[1] = ((6 * t2 - 6 * t) * p0 + (3 * t2 - 4 * t + 1) * T * m0 + (6 * t - 6 * t2) * p1 + (3 * t2 - 2 * t) * T * m1) / T; return o; }, HO = [0, 0];
class Diver { // one dolphin: cruises under water, now and then rolls up for a breath or leaps clear
  constructor(R, a, b, size) { Object.assign(this, { a, b, a0: a, b0: b, size, d: .34 + 1.5 * R() ** 1.5, rl: (R() - .5) * 1.1, ph: R() * TAU, kind: 0, tau: 0, next: R() * 6, y: -1, pitch: 0, roll: 0, vx: 3.5, vy: 0, T: 1, up: 0, spin: 0, amp: .1, arch: 0, bri: .70 + R() * .44, wx: 0, wz: 0, yaw: 0, px: 0, was: -1, x: 0, z: 0 }); this.y = -this.d; }
  begin(kind, R, o = {}) { this.kind = kind; this.tau = 0; this.up = o.up || 0; this.vl = o.vx || 4.5; this.spin = o.spin || 0; this.air = 2 * this.up / 9.81; this.T = kind === 1 ? 1.7 + R() * .5 : .75; this.vx0 = this.vx; }
  step(dt, R, L) { // height, pitch and bending of the back; returns 'out' or 'in' when the surface is broken
    const y0 = -.22 * this.size; let vy = 0, ev = null; this.was = this.y;
    if (this.kind === 0) { this.y = damp(this.y, -this.d, 1.5, dt); this.arch = damp(this.arch, 0, 4, dt); this.roll = damp(this.roll, this.rl * (.6 + .4 * sin(this.ph * .11 + this.size * 40)), 1.2, dt); this.amp = damp(this.amp, .07, 4, dt); vy = 0; this.next -= dt; }
    else if (this.kind === 1) { this.tau += dt; const u = this.tau / this.T, s = sin(Math.PI * u), top = -.045 * L * this.size; if (u >= 1) { this.kind = 0; this.next = 2 + R() * 5; this.rl = (R() - .5) * 1.2; } else { this.y = lerp(-this.d, top, s * s); vy = (top + this.d) * Math.PI / this.T * sin(TAU * u) * .8; this.roll = damp(this.roll, this.rl * .3, 3, dt); this.arch = .13 * s * s * s; if (u > .36 && u - dt / this.T <= .36) ev = 'breath'; } }
    else { this.tau += dt; const x = this.tau, A = this.T, B = A + this.air, C = B + 1; if (x < A) { hermite(-this.d, 0, y0, this.up, A, x, HO); this.y = HO[0]; vy = HO[1]; this.arch = damp(this.arch, -.05, 6, dt); this.amp = .105; }
      else if (x < B) { const u = x - A; this.y = y0 + this.up * u - 4.905 * u * u; vy = this.up - 9.81 * u; this.arch = damp(this.arch, clamp(9.81 / (this.vl * this.vl) * .40, .05, .20), 7, dt); this.amp = damp(this.amp, .035, 8, dt); this.roll = this.spin * smooth(0, 1, u / this.air); if (u - dt <= 0) ev = 'out'; }
      else if (x < C) { hermite(y0, -this.up, -this.d, 0, 1, x - B, HO); this.y = HO[0]; vy = HO[1]; this.arch = damp(this.arch, -.03, 5, dt); this.amp = damp(this.amp, .1, 4, dt); this.roll = damp(this.roll, Math.round(this.roll / TAU) * TAU, 4, dt); if (x - B - dt <= 0) ev = 'in'; } else { this.kind = 0; this.roll = 0; this.next = 1.2 + R() * 6; } }
    this.vx = damp(this.vx, this.kind === 2 ? this.vl : this.want ?? 3.5, this.kind === 2 ? 5 : 1.4, dt); this.pitch = damp(this.pitch, atan2(vy, max(this.vx, 1.5)), 14, dt); this.ph = (this.ph + dt * TAU * (.55 + .36 * this.vx) * (this.kind === 2 && this.y > 0 ? .5 : 1)) % (TAU * 64); this.vy = vy; return ev;
  }
}
function breakWater(fx, d, ev, yaw, L, strong = 1) {
  const s = L * d.size, x = d.wx + sin(yaw) * s * .3, z = d.wz + cos(yaw) * s * .3, v = abs(d.vy);
  if (ev === 'out') { spray(fx, x, z, yaw, { n: 18 * strong, up: 1 + v * .5, along: d.vx * .55, r: .3, size: .26, life: .62, op: .75 }); foam(x - sin(yaw) * .3, z - cos(yaw) * .3, .95, .20, 1.9, yaw, .75); }
  else if (ev === 'in') { spray(fx, x, z, yaw, { n: 28 * strong, up: 1.3 + v * .55, along: d.vx * .35, r: .38, size: .34, life: .85, op: .85, wide: .8 }); const q = Math.random(); foam(x + sin(yaw) * .4, z + cos(yaw) * .4, .9 + .6 * q, .30 + .25 * q, 2.6 + 1.4 * q, yaw + (q - .5) * .4, .9); if (q > .5) foam(x - sin(yaw) * 1.2, z - cos(yaw) * 1.2, .7, .16, 2, yaw, .6); }
  else if (ev === 'breath') { spray(fx, x, z, yaw, { n: 6, up: 1.7, along: d.vx * .3, r: .1, size: .16, life: .7, op: .3, wide: .2 }); foam(d.wx - sin(yaw) * .5, d.wz - cos(yaw) * .5, 1.1, .16, 1.8, yaw, .5); }
}
const five = () => Array.from({ length: 5 }, () => new THREE.Vector3());
function mark5(p, x, y, z, yaw, pitch, L, wide = .15, high = .1) { const sx = sin(yaw), sz = cos(yaw), cp = cos(pitch), sp = sin(pitch); p[0].set(x + sx * L * .33 * cp, y + L * .33 * sp, z + sz * L * .33 * cp); p[1].set(x - sx * L * .54 * cp, y - L * .54 * sp, z - sz * L * .54 * cp); p[2].set(x + sz * L * wide, y, z - sx * L * wide); p[3].set(x - sz * L * wide, y, z + sx * L * wide); p[4].set(x, y + L * high, z); return p; }
const axis = (x, y, z) => { if (!V.cam) return 0; const dx = x - V.eye.x, dy = y - V.eye.y, dz = z - V.eye.z, l = hypot(dx, dy, dz); return (dx * V.dir.x + dy * V.dir.y + dz * V.dir.z) / l; }; // 1: dead centre of the picture

function item(ctx, id, x, z, o) { // the shared part: a group at the place, lazy building, warmed shaders
  const group = new THREE.Group(); group.position.set(x, 0, z); group.name = id; ctx.scene.add(group); group.visible = false; const it = { id, group, center: new THREE.Vector3(x, 0, z), reach: 2600, visible: 0, special: false, pts: five(), points() { return this.pts; }, ...o }; let state = 0, last = -99;
  it.update = (dt, t, env) => { look(ctx.camera, t); if (state < 2) { if (!state) { it.need.forEach(n => kit(n)); state = 1; } else if (it.need.every(n => K[n].kit.ready)) { it.build(); state = 2; if (ctx.view?.warm) { for (const c of group.children) c.visible = true; group.visible = true; ctx.view.warm(group); } } return; } if (t - last > 6) it.wake?.(t, env); last = t; it.visible = 1; it.swim(min(dt, .1), t, env); };
  return it;
}
function dolphinPod(ctx, R, site) {
  const n = Math.round(site.n * [.6, .8, 1][quality.level]), L = K.bottlenose_dolphin.L, D = [], c = new THREE.Vector2(); let S, best = null, dirA = 0, hold = 0, noise = 0, gone = 0;
  for (let g = 0; D.length < n; g++) { const ga = (R() - .5) * 45, gb = (R() - .5) * 60, m = 5 + R() * 15 | 0; for (let i = 0; i < m && D.length < n; i++) for (let tr = 0; tr < 8; tr++) { const u = R() * TAU, q = sqrt(-2 * Math.log(R() + 1e-6)), a = ga + cos(u) * q * 6, b = gb + sin(u) * q * 7.5; if (D.some(o => abs(o.a - a) < 2.6 && abs(o.b - b) < 1.3)) continue; D.push(new Diver(R, a, b, R() < .13 ? .52 + R() * .2 : .84 + R() * .28)); break; } }
  const kids = Math.min(site.calves || 0, D.length >> 2); for (let i = 0; i < kids; i++) { const m = D[Math.round((i + .5) * D.length / kids) % D.length | 0], d = new Diver(R, m.a - .5, m.b + .8, .46 + R() * .08); m.size = max(m.size, .98); m.calf = d; d.mother = m; d.side = R() < .5 ? -1 : 1; d.late = -1; d.d = m.d = min(m.d, .8); d.next = 1e9; D.push(d); } // born from November on: a calf stays at its mother's side and does everything half a second after her
  const it = item(ctx, 'bottlenose_dolphin', site.x, site.z, { reach: 3000, size: 2.4, count: D.length, title: kids ? 'dolphin_calves' : '', need: ['bottlenose_dolphin'], facing: o => o.set(sin(best?.yaw || dirA), 0, cos(best?.yaw || dirA)),
    build() { S = new School('bottlenose_dolphin', it.group, D.length, { shadows: false, near: [20, 36, 56][quality.level] }); it.wake(); },
    wake() { const h = ctx.flight.heading, a = -sin(h) * sin(site.yaw) - cos(h) * cos(site.yaw); dirA = site.yaw + (a < 0 ? Math.PI : 0); gone = -min(280, max(0, hypot(site.x - V.eye.x, site.z - V.eye.z) - 500) * .08); c.set(sin(dirA) * gone, cos(dirA) * gone); }, // they travel the way we fly, and are where they should be when we come past
    swim(dt, t) { const V0 = gone < 500 ? 3.6 : 1.5; gone += V0 * dt; const wob = (noise2(t * .05, site.x) - .5) * .25, yaw0 = dirA + wob, fx = sin(dirA), fz = cos(dirA); c.x += sin(yaw0) * V0 * dt; c.y += cos(yaw0) * V0 * dt; tokens = min(140, tokens + dt * 500); S.begin(); let bs = -9, bd = null; const near = V.cam ? hypot(it.group.position.x + c.x - V.eye.x, it.group.position.z + c.y - V.eye.z) : 0;
      for (const d of D) { const front = smooth(-20, 45, d.a), act = noise2(d.b * .035 + 9, t * .11 + d.a * .012); if (d.kind === 0 && d.next < 0) { const j = R(), lively = act * .75 + front * .3; if (j < lively * .85) { const big = R(); d.begin(2, R, big > .93 ? { up: 6 + R() * 1.4, vx: 4 + R(), spin: R() < .4 ? (R() < .5 ? 1 : -1) * (1.2 + R() * 1.2) : 0 } : { up: 3.1 + R() * 1.7, vx: 4.6 + R() * 1.3, spin: (R() - .5) * 1.1 }); } else d.begin(1, R); d.next = 9; }
        d.want = V0 + clamp((d.a0 - d.a) * .22, -1.3, 1.6); const ev = d.step(dt, R, L); d.a += (d.vx - V0) * dt; const side = (noise2(d.b0 + t * .12, d.a0) - .5) * .5; d.b += (side * V0 + (d.b0 - d.b) * .1) * dt; d.yaw = yaw0 + atan2(side * V0, d.vx) * .8;
        if (d.mother) { const m = d.mother; d.want = m.vx + clamp((m.a - .55 - d.a) * 1.4, -1.5, 2); d.a = damp(d.a, m.a - .55, 1.6, dt); d.b = damp(d.b, m.b + .78 * d.side, 1.6, dt); d.yaw = m.yaw; d.next = 1e9; if (m.kind && !m.tauWas && d.late < 0) d.late = .45; m.tauWas = m.kind; if (d.late >= 0 && (d.late -= dt) < 0) d.begin(m.kind === 2 ? 2 : 1, R, { up: 2.7 + R() * .6, vx: m.vl }); }
        d.x = c.x + fx * d.a + fz * d.b; d.z = c.y + fz * d.a - fx * d.b; d.wx = it.group.position.x + d.x; d.wz = it.group.position.z + d.z; d.px = S.put(d.x, d.y, d.z, d.yaw, d.pitch, d.roll, d.size, d.ph, d.amp, d.arch, d.bri);
        if (d.px !== false) { if (ev && near < 2600) breakWater(ctx.fx, d, ev, d.yaw, L); if (d.kind === 2 && d.y > 0 && d.px > 40 && Math.random() < dt * 26) { const q = L * d.size * (.1 + .4 * Math.random()), o = Math.random(); ctx.fx.drop(d.wx - sin(d.yaw) * q, d.y - .1, d.wz - cos(d.yaw) * q, sin(d.yaw) * d.vx * .6 + o - .5, d.vy * .5 + o * .6, cos(d.yaw) * d.vx * .6 + .5 - o, .55, .04, .14, .7); } const s = axis(d.wx, d.y, d.wz) * 40 + (d.kind === 2 && d.y > -.25 ? .02 : 0) + (d.y > -.5 ? .01 : 0) + (d === best ? .008 : 0) + (d.calf ? .006 : 0); if (s > bs) { bs = s; bd = d; } } }
      best = bd || best || D[0]; if (best.kind === 2 && best.y > -.2) hold = 1.5; hold -= dt; it.special = hold > 0; mark5(it.pts, best.wx, best.y, best.wz, best.yaw, best.pitch, L * best.size); it.center.set(it.group.position.x + c.x, 0, it.group.position.z + c.y); it.visible = 1; S.end();
      noise -= dt; if (noise < 0 && near < 1300) { noise = .8 + Math.random() * 2.2; ctx.sound(Math.random() < .3 ? 'dolphin' : 'splash', it.pts[0], .35 + .3 * Math.random()); } } });
  return it;
}

// ---------- humpback dolphins, shy, in the back of the surf ----------
function surfDolphins(ctx, R, site) {
  const n = 3 + (R() * 3 | 0), L = K.humpback_dolphin.L, D = Array.from({ length: n }, (_, i) => new Diver(R, (i - n / 2) * 2.4 + R(), (R() - .5) * 5, i === n - 1 && n > 3 ? .62 : .92 + R() * .14)); let S, best = D[0], p = { x: 0, z: 0, yaw: site.yaw }, mode = 0, clock = 6, shore = site.yaw + Math.PI / 2, home = 0, dir = 1;
  const it = item(ctx, 'humpback_dolphin', site.x, site.z, { reach: 2000, size: 2.5, count: n, need: ['humpback_dolphin'], facing: o => o.set(sin(best.yaw), 0, cos(best.yaw)),
    build() { S = new School('humpback_dolphin', it.group, n, { near: n }); },
    wake() { p.x = p.z = 0; mode = 0; clock = 5; dir = ctx.flight.outward ? 1 : -1; it.inland(); },
    inland() { const at = ctx.terrain.shoreAt, x = site.x + p.x, z = site.z + p.z, gx = at(x + 24, z) - at(x - 24, z), gz = at(x, z + 24) - at(x, z - 24); if (hypot(gx, gz) > 4) shore = atan2(gx, gz); },
    swim(dt, t) { const s = ctx.terrain.shoreAt(site.x + p.x, site.z + p.z), along = shore + Math.PI / 2 * dir, fine = s < -300 || s > 100 ? -80 : s; clock -= dt; const near = hypot(site.x + p.x - V.eye.x, site.z + p.z - V.eye.z) < 1500;
      let want = along, V0 = 1.4; if (mode === 0) { want = along + clamp((fine + site.out) / 40, -.8, .8) * -dir * -1; if (clock < 0) { it.inland(); mode = 1; clock = 7.5; D.forEach((d, i) => { d.b0 = (i - (n - 1) / 2) * 2.1; d.a0 = (i % 2) * 1.1; }); } } else if (mode === 1) { want = shore; V0 = clock > 6.2 ? 2.5 : 5.4; if (clock < 0 || fine > -48) { mode = 2; clock = 7; dir = -dir; D.forEach((d, i) => { d.a0 = (i - n / 2) * 2.4; d.b0 = (R() - .5) * 5; if (d.kind !== 2 && i < 3) d.begin(2, R, { up: 3.2 + R() * 1.2, vx: 4.2 }); }); } } else { want = shore + Math.PI - .5 * dir; V0 = 2.4; if (fine < -site.out - 8 || clock < -14) { mode = 0; clock = 13 + R() * 5; } }
      p.yaw += clamp(angleDelta(p.yaw, want), -1.1 * dt, 1.1 * dt); p.x += sin(p.yaw) * V0 * dt; p.z += cos(p.yaw) * V0 * dt; const fx = sin(p.yaw), fz = cos(p.yaw), surfing = mode === 1 && clock < 6; tokens = min(140, tokens + dt * 100); S.begin(); let bs = -9;
      D.forEach((d, i) => { if (d.kind === 0 && !surfing && mode !== 1 && d.next < 0) { d.begin(1, R); d.next = 8; } d.d = surfing ? .26 : mode === 1 ? .5 : .6 + i * .09; d.want = V0 + clamp((d.a0 - d.a) * .3, -.9, 1.2); const ev = d.step(dt, R, L); if (d.kind === 0) d.next = min(d.next, 7); d.a += (d.vx - V0) * dt; d.b += (d.b0 - d.b) * .5 * dt; d.yaw = p.yaw + (noise2(t * .3 + i * 9, i) - .5) * .3; d.x = p.x + fx * d.a + fz * d.b; d.z = p.z + fz * d.a - fx * d.b; d.wx = site.x + d.x; d.wz = site.z + d.z;
        const y = d.y + (surfing ? sin(t * 2.1 + i) * .07 : 0), px = S.put(d.x, y, d.z, d.yaw, d.pitch + (surfing ? -.12 : 0), d.roll, d.size, d.ph, d.amp * (surfing ? .5 : 1), d.arch, d.bri, site.bottom); if (px) { if (ev && near) breakWater(ctx.fx, d, ev, d.yaw, L); if (surfing && near && Math.random() < dt * 9) { spray(ctx.fx, d.wx + fx * .5, d.wz + fz * .5, d.yaw, { n: 5, up: 1.5, along: 3.4, r: .4, size: .24, life: .5, op: .5, wide: .9 }); } } const q = axis(d.wx, y, d.wz) * 40 + (y > -.4 ? .01 : 0) + (d === best ? .01 : 0); if (q > bs) { bs = q; best = d; } });
      if (surfing && near) { home += dt; if (home > .16) { home = 0; for (let k = -1.5; k < 2; k++) { const o = k * 2.9 + (Math.random() - .5) * 2, a = -2 - Math.random() * 1.2; foam(site.x + p.x + fx * a + fz * o, site.z + p.z + fz * a - fx * o, 1, 1.7, 1.5, p.yaw, .5); } } }
      it.special = surfing || mode === 2 && clock > 5.4; mark5(it.pts, best.wx, best.y, best.wz, best.yaw, best.pitch, L * best.size); it.center.set(site.x + p.x, 0, site.z + p.z); S.end(); } });
  return it;
}

// ---------- sharks ----------
class Cruiser { // something that steers: keeps its own heading, speed and depth
  constructor(R, x, z, yaw, size) { Object.assign(this, { x, z, yaw, w: 0, v: 1.2, y: -1.2, ty: -1.2, tv: 1.2, size, ph: R() * TAU, pitch: 0, roll: 0, bri: .9 + R() * .2, seed: R() * 99, amp: .1, state: 0, clock: R() * 20 }); }
  steer(dt, want, turn = .5) { this.w = damp(this.w, clamp(angleDelta(this.yaw, want) * 1.2, -turn, turn), 1.8, dt); this.yaw += this.w * dt; this.v = damp(this.v, this.tv, 1.5, dt); this.x += sin(this.yaw) * this.v * dt; this.z += cos(this.yaw) * this.v * dt; const y = this.y; this.y = damp(this.y, this.ty, .8, dt); this.pitch = damp(this.pitch, clamp((this.y - y) / max(dt, .001) / this.v, -.5, .5), 4, dt); }
  beat(dt, L) { const s = L * this.size, f = (this.v / s * 1.15 + .22); this.ph = (this.ph + dt * TAU * f) % (TAU * 64); this.amp = damp(this.amp, clamp(.085 + this.v * .012, .08, .14), 2, dt); this.roll = damp(this.roll, clamp(-this.w * .5, -.35, .35), 3, dt); }
  bend() { return clamp(this.w / max(this.v, .4) * .85, -.42, .42); }
}
// ---------- whale sharks: slow, spotted, and just under the surface, with a fin and the tip of the tail in the air ----------
function whaleSharks(ctx, R, site) {
  const n = site.n || 1, L = K.whale_shark.L, A = Array.from({ length: n }, (_, i) => { const c = new Cruiser(R, i * 9 - (n - 1) * 4, i * 13 * (i % 2 ? 1 : -1), site.yaw + (R() - .5) * .5, i ? .76 + R() * .3 : site.size || 1.06); c.hx = c.x; c.hz = c.z; c.deep = -.92 * c.size - i * .25; c.ty = c.y = c.deep; c.clock = 12 + R() * 16; return c; }); let S, best = A[0], breath = 0;
  const it = item(ctx, 'whale_shark', site.x, site.z, { reach: 2600, size: 7.2, count: n, title: n > 1 ? 'whale_sharks' : '', need: ['whale_shark'], facing: o => o.set(sin(best.yaw), 0, cos(best.yaw)), build() { S = new School('whale_shark', it.group, n, { near: n }); }, wake() { for (const c of A) { c.x = c.hx; c.z = c.hz; c.state = 0; c.clock = 9 + R() * 14; } },
    swim(dt, t) { const near = it.center.distanceTo(V.eye) < 1500; S.begin(); let bs = -9; tokens = min(140, tokens + dt * 60);
      A.forEach((c, i) => { c.clock -= dt; if (c.clock < 0) { c.state = 1 - c.state; c.clock = c.state ? 13 + R() * 6 : 16 + R() * 14; } const feed = c.state === 1, r = hypot(c.x, c.z), back = atan2(-c.x, -c.z), want = c.yaw + (noise2(t * .045, c.seed) - .5) * 1.1 + angleDelta(c.yaw, back) * smooth(35, 75, r);
        c.tv = feed ? .75 : 1.05; c.ty = feed ? -.60 * c.size : c.deep + .16 * sin(t * .21 + c.seed); c.steer(dt, want, .16); c.up = damp(c.up || 0, feed ? .13 : 0, .7, dt); const s = L * c.size; c.ph = (c.ph + dt * TAU * (.17 + .13 * c.v)) % (TAU * 64); c.amp = damp(c.amp, .085 + .02 * c.v, 1, dt); c.roll = damp(c.roll, clamp(-c.w * .8, -.2, .2), 2, dt);
        const y = c.y + sin(t * .8 + c.seed) * .05, px = S.put(c.x, y, c.z, c.yaw, clamp(c.pitch, -.08, .08) + c.up, c.roll, c.size, c.ph, c.amp, c.bend() * .5, c.bri, 0), wx = site.x + c.x, wz = site.z + c.z, sx = sin(c.yaw), sz = cos(c.yaw);
        if (px && near) { if (feed && Math.random() < dt * 2.4) { const o = (Math.random() - .5) * 1.1; foam(wx + sx * s * .43 + sz * o, wz + sz * s * .43 - sx * o, .8, .5, 2.2, c.yaw, .5); } if (Math.random() < dt * 1.3) foam(wx - sx * s * .53, wz - sz * s * .53, .7, .18, 1.9, c.yaw, .42); if (Math.random() < dt * .8) foam(wx - sx * s * .12, wz - sz * s * .12, .55, .10, 1.4, c.yaw, .35); }
        const q = axis(wx, y, wz) * 40 + (feed ? .004 : 0) + (c === best ? .01 : 0); if (q > bs) { bs = q; best = c; } });
      it.special = best.up > .07; const bx = site.x + best.x, bz = site.z + best.z; mark5(it.pts, bx, best.y, bz, best.yaw, best.up, L * best.size, .20, .06); it.center.set(bx, 0, bz); S.end(); } });
  return it;
}
// ---------- manta rays, one behind the other; now and then one of them leaves the water altogether ----------
function mantas(ctx, R, site) {
  const n = site.n, L = K.manta_ray.L, A = Array.from({ length: n }, (_, i) => { const c = new Cruiser(R, 0, 0, site.yaw, (site.size || 1) * (i ? .86 + R() * .26 : 1.1)); c.off = i * 5.6; c.deep = -.55 - (i % 3) * .28; c.y = c.ty = c.deep; return c; }), lead = new Cruiser(R, 0, 0, site.yaw, 1), trail = []; let S, best = A[0], clock = 9, jump = null, mode = 0, vy = 0, tm = 0;
  const it = item(ctx, 'manta_ray', site.x, site.z, { reach: 2600, size: 3.9, count: n, title: site.title, need: ['manta_ray'], facing: o => o.set(sin(best.yaw), 0, cos(best.yaw)), breach() { clock = 0; }, build() { S = new School('manta_ray', it.group, n, { near: n }); }, wake() { clock = 6 + R() * 6; mode = 0; jump = null; },
    swim(dt, t) { const near = it.center.distanceTo(V.eye) < 1400; tokens = min(140, tokens + dt * 100); const r = hypot(lead.x, lead.z); lead.tv = 1.25; lead.steer(dt, lead.yaw + (noise2(t * .06, lead.seed) - .42) * 1.7 + angleDelta(lead.yaw, atan2(-lead.x, -lead.z)) * smooth(22, 55, r), .3); trail.unshift([lead.x, lead.z, lead.yaw, lead.v * dt]); if (trail.length > 1400) trail.pop();
      if (mode === 0) { clock -= dt; if (clock < 0 && near) { jump = best.px ? best : A[0]; mode = 1; tm = 0; jump.y0 = jump.y; } } S.begin(); let bs = -9;
      A.forEach((c, i) => { let d = 0, k = 0; while (k < trail.length - 1 && d < c.off) d += trail[k++][3]; const q = trail[k]; const tx = q[0] + sin(t * .3 + i * 2) * .6, tz = q[1] + cos(t * .27 + i) * .6; if (!c.on) { c.x = tx - sin(site.yaw) * max(0, c.off - d); c.z = tz - cos(site.yaw) * max(0, c.off - d); if (d >= c.off) c.on = 1; } else if (c !== jump) { c.x = damp(c.x, tx, 2, dt); c.z = damp(c.z, tz, 2, dt); } c.w = damp(c.w, angleDelta(c.yaw, q[2]) * 1.2, 2, dt); if (c !== jump) c.yaw += c.w * dt;
        c.ty = c.deep + .22 * sin(t * .23 + c.seed); let pitch = 0, roll = clamp(-c.w * 1.1, -.5, .5), amp = .20 + .035 * sin(t * .35 + c.seed), beat = .24;
        if (c === jump) { tm += dt; if (mode === 1) { const u = min(1, tm / 1.5); hermite(c.y0, -.6, -.5, 6.2, 1.5, u * 1.5, HO); c.y = HO[0]; pitch = 1.0 * smooth(.35, 1, u); beat = .9; amp = .26; c.x += sin(c.yaw) * 2.2 * dt; c.z += cos(c.yaw) * 2.2 * dt; if (u >= 1) { mode = 2; tm = 0; vy = 6.2; crash(ctx.fx, site.x + c.x, site.z + c.z, c.yaw, .9, 1.2, .5); } }
          else if (mode === 2) { vy -= 9.81 * dt; c.y += vy * dt; c.x += sin(c.yaw) * 2.6 * dt; c.z += cos(c.yaw) * 2.6 * dt; const u = clamp(tm / 1.25); pitch = lerp(1.0, -.35, smooth(.2, 1, u)); roll = .35 * sin(u * 3); beat = .8; amp = .3; if (vy < 0 && c.y < -.05) { mode = 3; tm = 0; crash(ctx.fx, site.x + c.x, site.z + c.z, c.yaw, 2.1, 2.1, 1); ctx.sound('bigsplash', it.pts[0], .8); } }
          else { c.y = damp(c.y, -1.1, 2, dt); pitch = 0; if (tm > 3) { jump = null; mode = 0; clock = 17 + R() * 12; } } } else c.y = damp(c.y, c.ty, .9, dt);
        c.pp = damp(c.pp || 0, pitch, 7, dt); c.roll = damp(c.roll, roll, 3, dt); c.ph = (c.ph + dt * TAU * beat) % (TAU * 64); c.amp = damp(c.amp, amp, 2, dt); c.px = S.put(c.x, c.y, c.z, c.yaw, c.pp, c.roll, c.size, c.ph, c.amp, 0, c.bri, 0); const wx = site.x + c.x, wz = site.z + c.z;
        if (c.px && near && c.y > -.7 && c.y < .1 && Math.random() < dt * .5) { const o = (Math.random() < .5 ? 1 : -1) * 1.05 * L * c.size; foam(wx + cos(c.yaw) * o, wz - sin(c.yaw) * o, .45, .16, 1.4, c.yaw, .5); }
        const w = axis(wx, c.y, wz) * 40 + (c === jump && mode === 2 ? .05 : 0) + (c === best ? .008 : 0); if (w > bs) { bs = w; best = c; } });
      it.special = mode === 2 || mode === 3 && tm < .8; mark5(it.pts, site.x + best.x, best.y, site.z + best.z, best.yaw, best.pp || 0, L * best.size, 1.0, .04); it.center.set(site.x + best.x, 0, site.z + best.z); S.end(); } });
  return it;
}
// ---------- turtles: up for a breath, a look round, and down again ----------
function turtles(ctx, R, site) {
  const name = site.kind, n = site.n || 1, L = K[name].L, A = Array.from({ length: n }, (_, i) => { const c = new Cruiser(R, i * 7 - n * 2, (R() - .5) * 14, R() * TAU, .9 + R() * .2); c.hx = c.x; c.hz = c.z; c.clock = i * 9 + R() * 6; c.y = c.ty = -.5; return c; }); let S, best = A[0];
  const it = item(ctx, name, site.x, site.z, { reach: 1700, size: L * .95, count: n, need: [name], facing: o => o.set(sin(best.yaw), 0, cos(best.yaw)), build() { S = new School(name, it.group, n, { near: n, shadows: !!site.bottom }); }, wake() { for (const c of A) { c.x = c.hx; c.z = c.hz; } },
    swim(dt, t) { S.begin(); let bs = -9; tokens = min(140, tokens + dt * 60); A.forEach((c, i) => { c.clock -= dt; if (c.clock < 0) { c.state = (c.state + 1) % 2; c.clock = c.state ? 9 + R() * 5 : 13 + R() * 9; } const up = c.state === 1, r = hypot(c.x, c.z), want = c.yaw + (noise2(t * .09, c.seed) - .5) * 1.4 + angleDelta(c.yaw, atan2(-c.x, -c.z)) * smooth(18, 34, r);
        c.tv = up ? .22 : .62; c.ty = up ? -(K[name].low || .085) * L : -.62 - .25 * noise2(t * .1, c.seed + 5); c.steer(dt, want, .35); c.ph = (c.ph + dt * TAU * (up ? .16 : .30)) % (TAU * 64); c.amp = damp(c.amp, (up ? .10 : .30) * (K[name].stiff || 1), 1.5, dt); c.up = damp(c.up || 0, up ? .20 : 0, 1.1, dt); c.roll = damp(c.roll, clamp(-c.w * .8, -.3, .3), 2, dt); const y = c.y + sin(t * 1.1 + c.seed) * .035;
        const px = S.put(c.x, y, c.z, c.yaw, clamp(c.pitch, -.2, .2) + c.up, c.roll, c.size, c.ph, c.amp, 0, c.bri, site.bottom || 0), wx = site.x + c.x, wz = site.z + c.z; if (px && up && c.up > .1 && Math.random() < dt * .9) foam(wx + sin(c.yaw) * L * .4, wz + cos(c.yaw) * L * .4, .3, .16, 1.5, c.yaw + Math.random(), .45); const q = axis(wx, y, wz) * 40 + (up ? .01 : 0) + (c === best ? .008 : 0); if (q > bs) { bs = q; best = c; } });
      it.special = best.up > .13; mark5(it.pts, site.x + best.x, best.y, site.z + best.z, best.yaw, best.up || 0, L * best.size, .36, .10); it.center.set(site.x + best.x, 0, site.z + best.z); S.end(); } });
  return it;
}
// ---------- dugongs: a few together, grazing slowly over the sea grass; up for a breath, nose first, and down again. The calf stays at its mother's side ----------
function dugongs(ctx, R, site) {
  const n = site.n || 3, L = K.dugong.L, A = Array.from({ length: n }, (_, i) => { const a = i * 2.4 + R(), q = i ? 7 + 5 * i * .7 : 0, c = new Cruiser(R, cos(a) * q, sin(a) * q, site.yaw + (R() - .5) * .9, .90 + R() * .16); c.hx = c.x; c.hz = c.z; c.clock = 3 + i * 4 + R() * 6; c.y = c.ty = -.9; c.state = 0; return c; });
  if (site.calf) { const c = new Cruiser(R, 1.2, -.4, site.yaw, .52); c.mother = A[0]; c.y = c.ty = -.7; A.push(c); } let S, best = A[0];
  const it = item(ctx, 'dugong', site.x, site.z, { reach: 2300, size: L, count: A.length, title: site.calf ? 'dugong_calf' : '', need: ['dugong'], facing: o => o.set(sin(best.yaw), 0, cos(best.yaw)), build() { S = new School('dugong', it.group, A.length, { near: A.length, shadows: !!site.bottom }); }, wake() { for (const c of A) if (!c.mother) { c.x = c.hx; c.z = c.hz; } },
    swim(dt, t) { S.begin(); let bs = -9; const near = it.center.distanceTo(V.eye) < 1300; tokens = min(140, tokens + dt * 60);
      A.forEach(c => { const m = c.mother; let up;
        if (m) { up = m.clock < 3.4 && m.state === 1 || m.up > .1; const tx = m.x + cos(m.yaw) * 1.25 - sin(m.yaw) * .5, tz = m.z - sin(m.yaw) * 1.25 - cos(m.yaw) * .5; c.x = damp(c.x, tx, 1.4, dt); c.z = damp(c.z, tz, 1.4, dt); c.yaw = damp(c.yaw, m.yaw, 1.6, dt); c.v = m.v; c.w = m.w; }
        else { c.clock -= dt; if (c.clock < 0) { c.state = 1 - c.state; c.clock = c.state ? 6 + R() * 3 : 13 + R() * 11; } up = c.state === 1; const r = hypot(c.x, c.z), want = c.yaw + (noise2(t * .07, c.seed) - .5) * 1.1 + angleDelta(c.yaw, atan2(-c.x, -c.z)) * smooth(16, 32, r); c.tv = up ? .75 : .45; c.steer(dt, want, .28); }
        const s = L * c.size, deep = -min(site.bottom ? site.bottom - .28 * s : 1.5, 1.25 + .35 * sin(c.seed)); c.ty = up ? -.115 * s : deep; c.y = damp(c.y, c.ty, up ? .85 : .6, dt); c.up = damp(c.up || 0, up ? clamp((c.y - c.ty) / -.5, 0, 1) * .10 + .17 : -.10 * smooth(-.3, -.9, c.y), 1.3, dt); c.roll = damp(c.roll, clamp(-c.w * .9, -.25, .25), 2, dt); c.ph = (c.ph + dt * TAU * (.20 + .16 * c.v)) % (TAU * 64); c.amp = damp(c.amp, up ? .13 : .08, 1.5, dt);
        const wx = site.x + c.x, wz = site.z + c.z, px = S.put(c.x, c.y + sin(t * 1.05 + c.seed) * .03, c.z, c.yaw, c.up, c.roll, c.size, c.ph, c.amp, up ? .05 : 0, c.bri, site.bottom || 0), sx = sin(c.yaw), sz = cos(c.yaw), out = up && c.y > -.17 * s; if (out && !c.was && px && near) { spray(ctx.fx, wx + sx * s * .4, wz + sz * s * .4, c.yaw, { n: 7, up: 1.3, along: .3, r: .1, size: .16, life: .7, op: .32, wide: .3 }); foam(wx + sx * s * .3, wz + sz * s * .3, .9, .5, 2.4, c.yaw, .55); } c.was = out;
        if (px && near && out && Math.random() < dt * 1.3) foam(wx + sx * s * .38, wz + sz * s * .38, .45, .25, 1.8, c.yaw + Math.random(), .45); const q = axis(wx, c.y, wz) * 40 + (out ? .02 : 0) + (m ? -.01 : 0) + (c === best ? .008 : 0); if (q > bs) { bs = q; best = c; } });
      it.special = !!best.was; mark5(it.pts, site.x + best.x, best.y, site.z + best.z, best.yaw, best.up || 0, L * best.size, .13, .08); it.center.set(site.x + best.x, 0, site.z + best.z); S.end(); } });
  return it;
}
// ---------- stingrays over the sand ----------
function stingrays(ctx, R, site) {
  const n = site.n, L = K.smalleye_stingray.L, A = Array.from({ length: n }, (_, i) => { const c = new Cruiser(R, (R() - .5) * site.r * 1.4, (R() - .5) * site.r * 1.4, R() * TAU, i ? .66 + R() * .42 : 1.18); c.deep = -site.bottom + .22; c.y = c.ty = c.deep; c.clock = R() * 12; return c; }); let S, best = A[0];
  const it = item(ctx, 'smalleye_stingray', site.x, site.z, { reach: 1600, size: 2.2, count: n, title: site.title, need: ['smalleye_stingray'], facing: o => o.set(sin(best.yaw), 0, cos(best.yaw)), build() { S = new School('smalleye_stingray', it.group, n, { near: n }); },
    swim(dt, t) { S.begin(); let bs = -9; A.forEach((c, i) => { c.clock -= dt; if (c.clock < 0) { c.state = 1 - c.state; c.clock = c.state ? 6 + R() * 5 : 17 + R() * 12; } const go = c.state && i ? 0 : 1, r = hypot(c.x, c.z), want = c.yaw + (noise2(t * .13, c.seed) - .5) * 2 + angleDelta(c.yaw, atan2(-c.x, -c.z)) * smooth(site.r * .6, site.r, r); c.tv = go ? .75 + .35 * noise2(t * .1, c.seed + 3) : .02; c.ty = go ? c.deep + (site.bottom - .75) * (.25 + .7 * noise2(t * .07, c.seed + 7)) : -site.bottom + .12; c.steer(dt, go ? want : c.yaw, .5); c.v = max(c.v, .02);
        c.ph = (c.ph + dt * TAU * (.12 + .5 * c.v)) % (TAU * 64); c.amp = damp(c.amp, go ? .105 + .03 * sin(t * .4 + c.seed) : .02, 1.2, dt); c.roll = damp(c.roll, clamp(-c.w * .5, -.3, .3), 2, dt); S.put(c.x, c.y, c.z, c.yaw, clamp(c.pitch, -.2, .2), c.roll, c.size, c.ph, c.amp, 0, c.bri, site.bottom); const q = axis(site.x + c.x, c.y, site.z + c.z) * 40 + go * .004 + (c === best ? .008 : 0); if (q > bs) { bs = q; best = c; } });
      it.special = best.v > .4 && best.y > -site.bottom + .3; mark5(it.pts, site.x + best.x, best.y, site.z + best.z, best.yaw, 0, L * best.size, .5, .03); S.end(); } });
  return it;
}

// ---------- where they are ----------  [kilometres along the flight, metres to the right of it]: the coast is followed twice, once from just inside the beach and once from outside the surf
const SITES = PLACE.fish;

export async function create(ctx) {
  const place = s => { const h = ctx.flight.headingAt(s.km * 1000), p = ctx.flight.path(s.km * 1000); return { ...s, x: p.x + Math.cos(h) * s.right, z: p.z - Math.sin(h) * s.right, yaw: s.yaw ?? h + Math.PI }; };
  makeFroth(ctx.scene); const R = ctx.rng, seed = () => makeRng(R() * 1e9 | 0), items = []; for (const [k, f] of [['whale_sharks', whaleSharks], ['mantas', mantas], ['turtles', turtles], ['dolphins', dolphinPod], ['surf', surfDolphins], ['rays', stingrays], ['dugongs', dugongs]]) for (const s of SITES[k] || []) items.push(f(ctx, seed(), place(s)));
  if (PLACE.tracks) items.push(...(await import('./tracks.js')).tracks({ ctx, list: PLACE.tracks, place, item, School, R })); // on the beach by first light
  let lake = null; if (PLACE.nests || PLACE.flies) { lake = (await import('./lake.js')).lake({ ctx, place, item, School, R, turtles, seed }); items.push(...lake); } // Lake Niassa
  const said = {}, NEAR = { whale_shark: 1150, manta_ray: 950, bottlenose_dolphin: 1300, leatherback_turtle: 850, dugong: 1000, cichlids: 700, mbuna: 650, lake_flies: 3200, lamps: 1500, otter: 600 };
  let quiet = 0; const hear = dt => { quiet -= dt; if (quiet > 0) return; for (const i of items) if (!said[i.id] && i.visible > .5 && has('first.' + i.id) && i.dist < (NEAR[i.id] || 800) && ctx.flight.warp < .2) { said[i.id] = 1; quiet = 12; ctx.say(both('first.' + i.id)); return; } };
  return { items, update(dt, t) { look(ctx.camera, t); run(); froth.update(); lake?.lit?.(); hear(dt); } };
}

// ---------- for the studio ----------
export function buildModel(name, { fx, rng }) {
  const k = K[name]; kit(name, true); const group = new THREE.Group(); makeFroth(group); const S = new School(name, group, 1, { near: 1, shadows: true }), R = rng, L = k.L; let act = 'idle', d = new Diver(R, 0, 0, 1), c = new Cruiser(R, 0, 0, 0, 1); d.next = 1e9;
  return { group, setAction(a) { act = a; }, update(dt, t) { look(null, t); froth.update(); const s = U.uSunDir.value; V.sun.set(-s.x, -s.z).multiplyScalar(.9); S.begin();
    if (act === 'show') S.put(0, 1.2, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0); else if (act === 'swimair') S.put(0, 1.2, 0, 0, 0, 0, 1, t * 5, .1, 0, 1, 0); else if (act === 'lo') { S.hi.geometry = Object.assign(S.q.lo.clone()); S.hi.geometry.setAttribute('aSw', S.hi.sw); S.put(0, 1.2, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0); }
    else if (k.mode === 0) { d.want = 3; if (d.kind === 0) { d.begin(act === 'roll' ? 1 : 2, R, { up: 4.4, vx: 4.6 }); d.next = 1e9; } const ev = d.step(dt, R, L); d.wx = d.wz = 0; if (ev) breakWater(fx, d, ev, 0, L); S.put(0, d.y, 0, 0, d.pitch, d.roll, 1, d.ph, d.amp, d.arch, 1, 0); }
    else { c.v = 1.2; c.w = act === 'turn' ? .3 : 0; c.beat(dt, L); S.put(0, act === 'fin' ? -.42 : -.13 * L, 0, 0, 0, c.roll, 1, t * 2.2, k.mode === 1 ? .1 : k.mode === 4 ? .3 : .2, c.bend(), 1, 0); } S.end(); } };
}
