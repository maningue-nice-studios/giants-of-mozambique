// What stands up from the picture: coconut palms, scanned trees, bushes and stones (nature.js), cars on the roads.
// The pictures are read by a worker, not by the graphics card: what grows where follows their colour, the map of sand and rock, the height, the distance to the sea and the town.
// Only where a tile has its aerial photograph is that read back, at 4 m a pixel, and every dark green blot in it becomes a tree. Only what the lens can resolve is drawn.
import { DATA } from '../which.js';
import * as THREE from 'three';
import { PLACE } from '../place.js';
import { U, quality, clamp, lerp, smooth, hash2, noise2, rng } from '../shared.js';
import { pass, draw, target, warmPasses } from '../render/pass.js';
import { PHOTO_GLSL, PHOTO_KEYS, photoUniforms } from './towns.js';
import { loadNature } from './nature.js';

const S = 1024, CELL = 128, NC = S / CELL, key = (i, j) => i + '_' + j;

// ---- cars: two lofted skins (body, cabin) and wheels; z forward. style 0 hatchback, 1 SUV, 2 bakkie. k: 0 body, 1 cabin, 2 tyre, 3 wheel; uv: cabin height 0..1 / wheel disc
const CAR = [{ L: 3.95, W: .87, sill: .24, R: .31, wheel: [1.24, -1.22], belt: [[-1.97, .74], [-1.85, .90], [-1.2, .94], [.75, .90], [1.45, .80], [1.85, .66], [1.97, .52]], roof: [[-1.86, .92], [-1.62, 1.24], [-1.35, 1.40], [-.6, 1.48], [.15, 1.44], [.45, 1.32], [1.02, .90]] },
  { L: 4.6, W: .94, sill: .30, R: .37, wheel: [1.42, -1.38], belt: [[-2.3, .86], [-2.2, 1.04], [-1.4, 1.09], [.95, 1.06], [1.7, .99], [2.15, .82], [2.3, .62]], roof: [[-2.2, 1.06], [-2.0, 1.45], [-1.7, 1.68], [-.8, 1.77], [.2, 1.72], [.55, 1.60], [1.22, 1.05]] },
  { L: 5.25, W: .93, sill: .34, R: .38, wheel: [1.62, -1.58], belt: [[-2.62, .92], [-2.58, 1.04], [-.8, 1.05], [1.2, 1.06], [2.0, 1.0], [2.45, .84], [2.62, .62]], roof: [[-.92, 1.05], [-.84, 1.50], [-.68, 1.70], [-.1, 1.76], [.5, 1.70], [.82, 1.58], [1.42, 1.05]] }];
function carModel(style) {
  const C = CAR[style], p = [], k = [], u = [], ix = [], f = (T, z) => { let i = 0; while (i < T.length - 2 && z > T[i + 1][0]) i++; const [z0, a] = T[i], [z1, b] = T[i + 1], t = clamp((z - z0) / (z1 - z0)); return lerp(a, b, t); }, h = C.L / 2, plan = z => C.W * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(z / h), 7)), .22) * .97 + .001, v = (x, y, z, part, a = 0, b = 0) => { p.push(x, y, z); k.push(part); u.push(a, b); return p.length / 3 - 1; };
  const loft = (Z, row, n) => { let last = -1; for (const z of Z) { const i0 = p.length / 3; row(z); if (last >= 0) for (let i = 0; i < n - 1; i++) ix.push(last + i, i0 + i + 1, i0 + i, last + i, last + i + 1, i0 + i + 1); last = i0; } };
  const mirror = (H, z, part) => { for (let i = 0; i < H.length; i++) v(-H[i][0], H[i][1], z, part, H[i][2] ?? 0); for (let i = H.length - 2; i >= 0; i--) v(H[i][0], H[i][1], z, part, H[i][2] ?? 0); };
  const ZB = [-1, -.985, -.95, -.86, -.7, -.5, -.25, 0, .25, .5, .7, .84, .93, .98, 1].map(t => t * h); loft(ZB, z => { const w = plan(z), y = f(C.belt, z), e = Math.min(1, Math.abs(z) > h * .97 ? .8 : 1), s = C.sill + (1 - e) * .3; mirror([[w * .86, s], [w * .985, s + .10], [w, lerp(s, y, .55)], [w * .975, y - .09], [w * .90, y - .02], [w * .5, y + .015], [0, y + .025]], z, 0); }, 13);
  const r0 = C.roof[0][0], r1 = C.roof[C.roof.length - 1][0], ZC = [0, .05, .12, .2, .35, .55, .7, .78, .88, 1].map(t => lerp(r0, r1, t)); loft(ZC, z => { const w = plan(z) * .90, b = f(C.belt, z) - .04, y = Math.max(b + .03, f(C.roof, z)), t = clamp((y - b) / .6); mirror([[w, b, 0], [lerp(w, w * .86, t), lerp(b, y, .62), .62], [lerp(w * .97, w * .78, t), lerp(b, y, .88), .88], [lerp(w * .8, w * .62, t), y - .012, 1], [0, y + .01, 1]], z, 1); }, 9);
  for (const z of C.wheel) for (const s of [-1, 1]) { const R = C.R, x1 = s * (C.W + .012), x0 = s * (C.W - .22), q0 = p.length / 3, N = 16; for (let i = 0; i <= N; i++) { const a = i / N * 6.2832, c = Math.cos(a), d = Math.sin(a); v(x0, R + d * R, z + c * R, 2); v(x1 - s * .03, R + d * R, z + c * R, 2); v(x1, R + d * R * .92, z + c * R * .92, 2); v(x1, R + d * R * .70, z + c * R * .70, 2); v(x1 - s * .02, R + d * R * .70, z + c * R * .70, 3, c, d); v(x1 - s * .035, R, z, 3, 0, 0); } for (let i = 0; i < N; i++) for (const m of [0, 1, 2, 4]) { const A = q0 + i * 6 + m, B = A + 6; s > 0 ? ix.push(A, A + 1, B, B, A + 1, B + 1) : ix.push(A, B, A + 1, B, B + 1, A + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); g.setAttribute('k', new THREE.BufferAttribute(new Float32Array(k), 1)); g.setAttribute('q', new THREE.BufferAttribute(new Float32Array(u), 2)); g.setAttribute('c', new THREE.BufferAttribute(new Float32Array(k.length * 4).map((_, i) => [C.wheel[0], C.wheel[1], C.R, style === 2 ? 2.62 : h][i % 4]), 4)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
function carPaint() {
  const m = new THREE.MeshPhysicalMaterial({ roughness: .42, metalness: .1, clearcoat: .7, clearcoatRoughness: .1, side: THREE.DoubleSide }); m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float k; attribute vec2 q; attribute vec4 c; varying float vK; varying vec2 vQ; varying vec3 vL, vM; flat varying vec4 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK = k; vQ = q; vL = position; vM = normal; vW = c;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vK; varying vec2 vQ; varying vec3 vL, vM; flat varying vec4 vW;').replace('#include <color_fragment>', `#include <color_fragment>
      vec3 pn = normalize(vM), em = vec3(0.); float rr = -1., bk = step(2.6, vW.w), px = max(fwidth(vL.z), .004), side = smoothstep(.55, .8, abs(pn.x)); vec3 body = diffuseColor.rgb;
      if (vK < .5) { vec2 w0 = vec2(vL.z - vW.x, vL.y - vW.z), w1 = vec2(vL.z - vW.y, vL.y - vW.z); float arch = min(length(w0), length(w1)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.012), smoothstep(vW.z + .075, vW.z + .055, arch) * step(.5, abs(vL.x)) * step(.1, abs(pn.x) + .2)); diffuseColor.rgb *= mix(.12, 1., smoothstep(.34, .42, vL.y + (1. - bk) * .06));
        float seam = min(min(abs(vL.z - .92), abs(vL.z + .12)), abs(vL.z + 1.0) + bk * 9.); diffuseColor.rgb *= 1. - .6 * side * smoothstep(px + .012, .004, seam) * step(.4, vL.y); diffuseColor.rgb *= 1. - .5 * step(vW.w * .0 + abs(vL.z - .1), .0);
        float front = step(vW.w * .86, vL.z), rear = step(vL.z, -vW.w * .93); float lampY = smoothstep(.10, .07, abs(vL.y - (vW.z * 1.2 + .28))); if (front > .5) { float lamp = lampY * step(.46, abs(vL.x)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.55), lamp); em += vec3(.35, .33, .28) * lamp; float grill = step(abs(vL.x), .42) * smoothstep(.10, .08, abs(vL.y - (vW.z * 1.2 + .22))); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.015), grill); if (grill + lamp > .5) rr = .25; }
        if (rear > .5) { float lamp = smoothstep(.13, .10, abs(vL.y - (vW.z * 1.3 + .36))) * step(.62, abs(vL.x)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.35, .012, .01), lamp); em += vec3(.06, .002, .001) * lamp; float plate = step(abs(vL.x), .26) * step(abs(vL.y - .62), .055); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.6), plate); }
        if (bk > .5 && vL.z < -.95 && vL.z > -2.5 && abs(vL.x) < .74 && abs(pn.y) > .6) { diffuseColor.rgb = vec3(.02); rr = .9; } }
      else if (vK < 1.5) { float screen = smoothstep(.30, .42, abs(pn.z)) * smoothstep(.10, .2, vQ.x + .12), win = smoothstep(.06, .12, vQ.x) * smoothstep(.90, .84, vQ.x) * side, post = smoothstep(px + .035, .02, min(abs(vL.z + .12), abs(vL.z + 1.0) + bk * 9.)); float gl = max(screen * smoothstep(1.02, .98, vQ.x * step(abs(pn.z), .3) + .0), win * (1. - post)); if (gl > .02) { diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.012, .015, .018), gl); if (gl > .5) rr = .06; } }
      else if (vK < 2.5) { diffuseColor.rgb = vec3(.016); rr = .9; } else { float a = atan(vQ.y, vQ.x), r = length(vQ); diffuseColor.rgb = mix(vec3(.02), vec3(.42), max(max(smoothstep(.0, .3, cos(a * 5.) - .15), step(.88, r)), step(r, .22))); rr = .35; }`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nif (rr >= 0.) roughnessFactor = rr;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += em;'); };
  return m;
}
// for studio.html: model=car0 | car1 | car2
export function buildModel(name) { const g = new THREE.Group(), m = new THREE.InstancedMesh(carModel(+name.slice(3)), carPaint(), 1); m.setMatrixAt(0, new THREE.Matrix4()); m.setColorAt(0, new THREE.Color(.6, .6, .58)); g.add(m); return { group: g, update() {}, setAction() {} }; }
// ---------------------------------------------------------------- pictures as numbers
// Runs in a worker: the picture as RGBA; of a drawing of roads (kind g) only two numbers for every 2 m: road or track, and garden.
async function decode({ url, kind }) {
  const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); const b = await createImageBitmap(await r.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }), w = b.width, h = b.height;
  const c = typeof OffscreenCanvas === 'undefined' ? Object.assign(document.createElement('canvas'), { width: w, height: h }) : new OffscreenCanvas(w, h), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(b, 0, 0); b.close(); const d = x.getImageData(0, 0, w, h).data; if (kind !== 'g') return new Uint8Array(d.buffer);
  const n = 512, k = w / n, o = new Uint8Array(n * n * 2); for (let y = 0; y < h; y++) for (let q = 0; q < w; q++) { const i = (y * w + q) * 4, j = ((y / k | 0) * n + (q / k | 0)) * 2; o[j] = Math.max(o[j], d[i], d[i + 1]); o[j + 1] = Math.max(o[j + 1], d[i + 2]); } return o;
}
function reader() { // one worker; the main thread where a worker cannot draw
  let w = null, n = 0; const wait = new Map(), fall = () => { w = null; for (const [q, ok, no] of wait.values()) decode(q).then(ok, no); wait.clear(); };
  try { if (typeof OffscreenCanvas !== 'undefined') { w = new Worker(URL.createObjectURL(new Blob([`${decode}\nonmessage = async e => { const { id, q } = e.data; try { const m = await decode(q); postMessage({ id, m }, [m.buffer]); } catch (err) { postMessage({ id, err: String(err) }); } };`], { type: 'text/javascript' }))); w.onmessage = ({ data: { id, m, err } }) => { const p = wait.get(id); if (!p) return; wait.delete(id); m ? p[1](m) : p[2](new Error(err)); }; w.onerror = fall; } } catch { w = null; }
  return q => w ? new Promise((ok, no) => { wait.set(++n, [q, ok, no]); w.postMessage({ id: n, q }); }) : decode(q);
}

// ---------------------------------------------------------------- what grows
// colour of each scanned plant against the scan: a little greyer than the scan, green as the rains leave it. A plant record: x, foot, z, height, width, kind, turn, seed, r, g, b, slope x, slope z, lean
const TINT = { milkwood: [.62, .66, .56], thicket: [.68, .70, .58], windtree: [.66, .70, .56], broad: [.62, .68, .52], palm: [.70, .73, .56], pine: [.70, .74, .72], taaibos: [.74, .76, .62], bietou: [.62, .66, .52], dune: [.74, .74, .66], grass: [1.18, 1.16, .92], othonna: [.74, .76, .62] };
const PF = 14, RF = 12, STONE = ['reef', 'field', 'ledge', 'stack', 'block', 'boulder', 'slab']; // a stone: x, foot, z, height as drawn, width, kind, turn, wet by the sea, r, g, b, seed

export function createScatter(ctx) {
  const { scene, camera, terrain, view, towns, fx } = ctx, L = quality.level, group = new THREE.Group(); group.name = 'scatter'; scene.add(group);
  const REACH = [900, 1800, 2600][L], SEEN = [6, 4.2, 3.4][L], CAP = [2200, 4800, 7600][L], STEP = [4.2, 3.0, 2.4][L], ROCKS = [[5, 55, 240], [12, 110, 420], [26, 210, 700]][L];
  const stats = { near: 0, far: 0, plants: 0, stones: 0, cells: 0, tris: 0, ms: 0, worst: 0, cars: 0, lim: 0 };

  // ---- what is drawn: all plants in one mesh, one instanced mesh per stone and detail ----
  const uSun = { value: 1 }, stones = []; let nature = null, plants = null, made = false, lim = SEEN, limS = SEEN;
  function* prepare() {
    while (!nature) yield 1; nature.uSeen.value = SEEN; plants = nature.plants(CAP, { soil: true, cast: true }); plants.mesh.visible = false; group.add(plants.group); view.warm?.(plants.group); view.warm?.(new THREE.Mesh(plants.mesh.geometry, plants.mesh.customDepthMaterial)); yield;
    for (const k of STONE) { stones.push([0, 1, 2].map(far => { const r = nature.rocks(k, ROCKS[far], { far, cast: far < (L ? 2 : 1) }); r.mesh.visible = false; group.add(r.mesh); return r; })); yield; } view.warm?.(stones[0][0].mesh); view.warm?.(new THREE.Mesh(stones[0][0].mesh.geometry, stones[0][0].mesh.customDepthMaterial)); made = true;
  }
  let prep = prepare(), lost = false; loadNature({ renderer: view.renderer, level: L }).then(n => { nature = n; }).catch(e => { lost = true; console.warn('scatter: no plants', e.message); });

  // ---- the pictures of a tile ----
  const read = reader(), images = new Map(), maps = new Map(), PX = 256; let reading = false; // maps: tile key -> { c, x, g, rgb, fine }
  const image = (kind, k) => { const id = kind + '/' + k; let p = images.get(id); if (!p) { p = { at: 0, data: read({ url: DATA + id + '.webp', kind }).catch(() => null) }; images.set(id, p); } p.at = tick; return p.data; };
  const back = photoUniforms(), RT = target(PX, PX, { type: THREE.UnsignedByteType }), pPhoto = pass(PHOTO_GLSL + 'void main() { gl_FragColor = vec4(sqrt(clamp(photoAt(vUv, 2.), 0., 1.)), 1.); }', back); warmPasses(view.renderer);
  async function survey(id, skin) {
    reading = true; const [i, j] = id.split('_').map(Number), big = key(Math.floor(i / 4), Math.floor(j / 4)), had = terrain.has, u = skin.material.uniforms, fine = u.uFine.value && u.uMix.value >= 1; let rgb = null;
    try { if (fine) { for (const k of PHOTO_KEYS) { const c = u[k].value; if (c?.isVector4) back[k].value.copy(c); else back[k].value = c; } const r = view.renderer, was = r.getRenderTarget(); draw(r, pPhoto, RT); const a = r.readRenderTargetPixelsAsync(RT, 0, 0, PX, PX, new Uint8Array(PX * PX * 4)); r.setRenderTarget(was); rgb = await a; }
      const [c, x, g] = await Promise.all([had.c.has(big) ? image('c', big) : null, had.c.has(big) ? image('x', big) : null, had.g.has(id) ? image('g', id) : null]); maps.set(id, { c, x, g, rgb, fine: !!rgb }); } catch (e) { console.info('scatter: pictures', e.message); maps.set(id, { c: null }); } reading = false;
  }

  // ---- filling a cell ----
  const A = [0, 0, 0], C = [0, 0, 0], H = terrain.heightAt, [SPARSE, ...DARK] = PLACE.trees || [.004, 86, 62], LV = PLACE.level || (() => 0); // trees: how many stand in the open (0..1), and between which two tones of the picture the wood closes. LV: how high the water stands there. 0, but a river below a dam lies lower than its lake
  function tools(c, M) { // the pictures under this cell. aux(x, z) -> A: metres from the sea, sand, rock (in the sea: how open it is, rock on the bed); colour(x, z) -> C
    const X4 = Math.floor(c.x / 4096) * 4096, Z4 = Math.floor(c.z / 4096) * 4096, TX = Math.floor(c.x / S) * S, TZ = Math.floor(c.z / S) * S, NX = M.x ? Math.sqrt(M.x.length / 4) : 256, WX = 4096 / NX, NC = M.rgb ? PX : M.c ? Math.sqrt(M.c.length / 4) : 256, WC = M.rgb ? S / PX : 4096 / NC;
    const aux = (x, z) => { const a = M.x; if (!a) { A[0] = -900; A[1] = 1; A[2] = 0; return A; } const n = NX, u = clamp((x - X4) / WX - .5, 0, n - 1.001), v = clamp((z - Z4) / WX - .5, 0, n - 1.001), i = u | 0, j = v | 0, p = u - i, q = v - j, o = (j * n + i) * 4, r = o + n * 4; for (let k = 0; k < 3; k++) A[k] = (a[o + k] * (1 - p) + a[o + 4 + k] * p) * (1 - q) + (a[r + k] * (1 - p) + a[r + 4 + k] * p) * q; A[0] = (A[0] - 128) * 2; A[1] /= 255; A[2] /= 255; return A; };
    const colour = (x, z) => { const a = M.rgb || M.c, w = WC, n = NC, i = (clamp((z - (M.rgb ? TZ : Z4)) / w | 0, 0, n - 1) * n + clamp((x - (M.rgb ? TX : X4)) / w | 0, 0, n - 1)) * 4; if (!a) { C[0] = 90; C[1] = 84; C[2] = 60; return C; } C[0] = a[i]; C[1] = a[i + 1]; C[2] = a[i + 2]; return C; };
    const road = (x, z, r = 0) => { const g = M.g; if (!g) return false; const u = (x - TX) / 2, v = (z - TZ) / 2; for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) if (g[(clamp(v + b | 0, 0, 511) * 512 + clamp(u + a | 0, 0, 511)) * 2] > 50) return true; return false; };
    return { aux, colour, road };
  }
  const lumOf = c => c[0] * .3 + c[1] * .55 + c[2] * .15;
  function plant(out, c, k, x, y, z, h, w, turn, seed, lum, lean, nx = 0, nz = 0) { // lum: brightness of the picture there against what is usual
    const t = TINT[k], v = (.80 + .40 * ((seed * 13.7) % 1)) * lum, warm = ((seed * 5.3) % 1 - .5) * .22; out.push(x - c.x, y, z - c.z, h, w, nature.index[k], turn, seed, t[0] * v * (1 + warm), t[1] * v, t[2] * v * (1 - warm), nx, nz, lean); }
  function slopeAt(x, z, e = 4) { const a = H(x - e, z) - H(x + e, z), b = H(x, z - e) - H(x, z + e), l = 1 / Math.sqrt(a * a + b * b + 4 * e * e); return [a * l, b * l]; }

  function* fill(c, M) { // trees, thickets, mangroves, stones
    const X = c.x, Z = c.z, T = tools(c, M), { aux, colour, road } = T, big = [], stone = [], R = rng(hash2(X | 0, Z | 0) * 4294967295), taken = c.taken = [];
    let land = false, sea = false, coast = false, calm = 0, wet = 0; for (let j = -1; j <= 5; j++) for (let i = -1; i <= 5; i++) { const [s, g] = aux(X + i * 32, Z + j * 32); if (s > 0) land = true; if (s < 0) sea = true; if (Math.abs(s) < 70) coast = true; if (s < -3 && s > -60) { wet++; if (g < .22) calm++; } } c.calm = calm > wet * .3; // a lagoon
    const free = (x, z, r) => !taken.some(t => (t[0] - x) ** 2 + (t[1] - z) ** 2 < (t[2] + r) ** 2 * .55), shut = (x, z) => towns.reserved(x, z) || towns.blocked(x, z);
    const foot = (x, z, r) => { const y = H(x, z); return [y, Math.min(y, H(x + r, z), H(x - r, z), H(x, z + r), H(x, z - r)), Math.max(y, H(x + r, z), H(x - r, z), H(x, z + r), H(x, z - r))]; };
    let g0 = 0; for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) g0 += lumOf(colour(X - 60 + i * 34, Z - 60 + j * 34)); g0 /= 64; c.g0 = g0;
    if (land) {
      const tree = (k, x, z, h, w, lean = 0, low = 1) => { const rr = Math.min(3, w * .3), [y, lo] = foot(x, z, rr), [nx, nz] = slopeAt(x, z); if (y - LV(x, z) < low) return; taken.push([x, z, w * .5]); plant(big, c, k, x, (y + lo) / 2 - .05 * h * (h < w ? 1 : .3), z, h, w, R(), R(), clamp(lumOf(colour(x, z)) / g0, .82, 1.12), lean, nx, nz); };
      yield;
      const palms = (x, z) => PLACE.plains?.some(([a, b, u, v]) => ((x - a) / u) ** 2 + ((z - b) / v) ** 2 < 1) ? .012 : .35 + .65 * smooth(.36, .60, noise2(x / 210 + 17, z / 210)); // palms stand in groves
      const wood = PLACE.mangroves?.length && ((x, z) => PLACE.mangroves.some(([a, b, u, v]) => ((x - a) / u) ** 2 + ((z - b) / v) ** 2 < 1)); // [x, z, half width, half height]
      for (let j = 0; j < 16; j++) { for (let i = 0; i < 16; i++) { // the satellite has a pixel for every 10 m: likely places on a grid of 8 m, more where the picture is dark and green
          const x = X + (i + R()) * 8, z = Z + (j + R()) * 8, o = R(), [s, sand] = aux(x, z), y = H(x, z); if (s < (c.calm ? 3 : 16)) continue; const dn = towns.density(x, z), bare = clamp(1.05 - sand * 1.25), l = lumOf(colour(x, z)), dark = clamp(1.7 - l / g0 * .8, .2, 1.15), cl = noise2(x / 58 + 3, z / 58) * .6 + noise2(x / 19, z / 19 + 7) * .4;
          if (shut(x, z) || towns.blocked(x + 2, z + 2) || towns.blocked(x - 2, z - 2) || road(x, z, 1)) continue;
          if (PLACE.savanna) { if (y - LV(x, z) > .8 && o < SPARSE + .95 * smooth(DARK[0], DARK[1], l) * (.55 + .45 * smooth(.38, .58, cl))) { const u = R(), g = R(), w = u < .5 ? 6 + 6 * R() : u < .8 ? 6 + 5 * R() : 3 + 3 * R(); if (free(x, z, w * .4)) tree(u < .5 ? 'broad' : u < .8 ? 'windtree' : 'thicket', x, z, u < .5 ? 5 + 5 * g : u < .8 ? 4.5 + 3.5 * g : 1.8 + 1.6 * g, w, 0); } continue; } // no sea and no coconuts: open grass where the satellite sees light green, woods where it sees dark
          if (wood?.(x, z)) { const q = colour(x, z); if (q[1] > q[0] * 1.2 && lumOf(q) < 104) { if (o < .92) { const w = 6 + 4 * R(); if (free(x, z, w * .42)) tree(R() < .62 ? 'milkwood' : 'broad', x, z, 3.2 + 3 * R() * (.5 + cl), w, 0, .1); } continue; } } // a wood of mangroves, wherever the satellite sees dark green in it
          if (c.calm && s < 90 && y < 2.2) { if (y > .25 && bare > .35 && o < .75 * dark * smooth(.40, .56, cl)) { const w = 3 + 4 * R(); if (free(x, z, w / 2)) tree(R() < .55 ? 'milkwood' : 'thicket', x, z, 1.6 + 2.6 * R(), w, 0, .1); } continue; } // mangroves along the quiet water
          if (y < 1.4) continue; const settled = dn > .03, front = s < 130, p = settled ? .26 + .34 * smooth(.45, .62, cl) : front ? bare * dark * smooth(.44, .58, cl) * .8 : bare * dark * (.09 + .42 * smooth(.50, .66, cl)); if (o > p) continue;
          const f = R(), g = R(), r = 1.6 + 2.6 * g; if (!free(x, z, r * .7)) continue; const lean = front ? .10 + .25 * R() : .03 + .05 * R(), P = palms(x, z) * (settled ? .72 : front ? .16 : .42);
          if (f < P && s > 24) { const h = 7 + 9 * g * (.6 + .4 * R()), n = R() < .35 ? 2 : 1; for (let q = 0; q < n; q++) { const px = x + q * (2 + 3 * R()), pz = z + q * (3 * R() - 1.5); if (q && (shut(px, pz) || road(px, pz))) break; tree('palm', px, pz, h * (1 - .25 * q * R()), 7.4 + 2.6 * R(), .04 + .10 * R()); taken.at(-1)[2] = 1.6; } continue; }
          const u = (f - P) / (1 - P);
          if (front) tree(u < .40 ? 'thicket' : u < .75 ? 'milkwood' : 'bietou', x, z, (.9 + 1.7 * g) * lerp(.7, 1, smooth(16, 110, s)), 2.6 + 3.2 * R(), lean); // the low, salt-clipped bush of the dunes
          else if (settled) tree(u < .46 ? 'broad' : u < .62 ? 'windtree' : u < .72 && s < 700 ? 'pine' : u < .86 ? 'thicket' : 'bietou', x, z, u < .46 ? 4.5 + 4 * g : u < .62 ? 3.5 + 2.5 * g : u < .72 && s < 700 ? 8 + 6 * g : 1.6 + 1.4 * g, u < .46 ? 6 + 5 * R() : u < .62 ? 5 + 2 * g : u < .72 && s < 700 ? 4.4 + 2 * R() : 3 + 2 * R(), lean); // mango and cashew, casuarinas near the sea, hedges
          else tree(u < .34 ? 'broad' : u < .48 ? 'windtree' : u < .74 ? 'thicket' : 'milkwood', x, z, u < .34 ? 4 + 3.5 * g : u < .48 ? 3.2 + 2 * g : 1.5 + 1.8 * g, u < .34 ? 6 + 4.5 * R() : 3.6 + 3.2 * R(), lean); } if (j % 3 === 2) yield; }
    }
    // one direction of the beds for a whole stretch of coast; colour runs from grey to rust from outcrop to outcrop
    function rockAt(k, x, z, w, tall, s, drown = 0) {
      const m = nature.meta.rocks[k], h = w * m.height * tall, r = w * .33, [y, lo, hi] = s < 2 ? [LV(x, z), LV(x, z), LV(x, z)] : foot(x, z, r), [cr, cg, cb] = colour(x, z), rust = smooth(.35, .7, noise2(x / 70 + 9, z / 70)), v = (.8 + .4 * R()) * (s < 3 ? .8 : 1), dir = noise2(x / 900 + 4, z / 900) * .5, loose = k === 'block' || k === 'boulder' || k === 'slab'; if (hi - lo > (loose ? h * 1.6 + .6 : h * .55 + .15)) return loose ? 0 : rockAt(w > 6 ? 'ledge' : 'block', x, z, w * (w > 6 ? .42 : .4), tall, s, drown);
      const pull = .25, col = [lerp(lerp(.142, .160, rust), (cr / 255) ** 2, pull) * v, lerp(lerp(.128, .124, rust), (cg / 255) ** 2, pull) * v, lerp(lerp(.108, .092, rust), (cb / 255) ** 2, pull) * v]; stone.push(x - X, lerp(y, lo, loose ? .7 : 1) - h * ({ reef: .46, field: .30, ledge: .30, slab: .46, stack: .24 }[k] ?? .26) - drown - (s < 2 && k === 'ledge' ? .12 * h : 0), z - Z, h / m.height, w, STONE.indexOf(k), dir + (loose ? R() * .5 : (R() - .5) * .05) + (R() < .5 ? .5 : 0), s < 26 ? 1 : 0, ...col.map((q, i) => clamp(q / m.mean[i], .2, 3)), R()); }
    if (coast) { const surf = c.surf = [], rocky = (x, z, s) => { const e = 10, gx = terrain.shoreAt(x + e, z) - terrain.shoreAt(x - e, z), gz = terrain.shoreAt(x, z + e) - terrain.shoreAt(x, z - e), gl = Math.hypot(gx, gz) || 1, go = Math.max(0, 16 - s), out = Math.max(0, s + 14); aux(x - gx / gl * out, z - gz / gl * out); if (A[1] < .2) return 0; aux(x + gx / gl * go, z + gz / gl * go); return Math.max(clamp(A[2] * 1.5 - A[1] * .55 - .18), clamp(1 - A[1] * 1.7) * smooth(34, 14, s) * .8) * (s < 0 ? smooth(-46, -8, s) : smooth(52, 16, s)); }, lump = (x, z) => noise2(x / 41 + 5, z / 41) * .6 + noise2(x / 15, z / 15) * .4;
      if (!c.calm) for (let j = 0; j < 18; j++) { for (let i = 0; i < 18; i++) { // ledges: broad pieces that run into each other
          const x = X + (i + R()) * 7.1, z = Z + (j + R()) * 7.1, o = R(), b = R(), s = aux(x, z)[0]; if (s > 52 || s < -46) continue; const p = rocky(x, z, s) * smooth(.36, .52, lump(x, z)); if (o > p || towns.reserved(x, z) || s > -6 && towns.blocked(x, z) || H(x, z) - LV(x, z) > 16) continue; const st = s < 2 ? 0 : Math.hypot(...slopeAt(x, z)), f = R(), k = st > .22 ? (f < .5 ? 'ledge' : 'stack') : f < .28 ? 'reef' : f < .60 ? 'field' : f < .90 ? 'ledge' : 'stack', w = k === 'reef' ? 11 + 15 * b : k === 'field' ? 7 + 8 * b : k === 'ledge' ? 4 + 6 * b * b : 2.6 + 3 * b; if (s > 4 && road(x, z, 2 + (w / 4 | 0))) continue;
          rockAt(k, x, z, w, (.7 + .6 * R()) * (k === 'reef' ? 1.25 : 1), s, s < 0 ? .4 * R() * smooth(0, -30, s) : 0); if (s < -6 && w > 3) surf.push([x, z, Math.min(w * .5, 3)]); } if (j % 5 === 4) yield; }
      const step = [4.4, 3.2, 2.5][L]; for (let v = 0; v < CELL; v += step) { for (let u = 0; u < CELL; u += step) { // rubble round them, a few loose stones on the sand
          const x = X + u + R() * step, z = Z + v + R() * step, o = R(), b = R(), s = aux(x, z)[0]; if (s > 52 || s < -40) continue; const q = lump(x, z); if (o > (smooth(.34, .52, q) * .42 + .004) * step / 2.5) continue; const p = rocky(x, z, s) * lerp(1, .35, smooth(8, 26, s)); if (o > p * (smooth(.34, .52, q) * .42 + .004) * step / 2.5 || towns.reserved(x, z) || s > -6 && towns.blocked(x, z) || H(x, z) - LV(x, z) > 16 || s > 4 && road(x, z, 2)) continue; const w = .5 + .9 * R() + 3.2 * b ** 6, f = R(); rockAt(f < .40 ? 'block' : f < .66 ? 'boulder' : f < .82 && w < 2 ? 'slab' : 'stack', x, z, w, .75 + .6 * R(), s, s < 0 ? .3 * w * R() : 0); } if ((v / step | 0) % 7 === 6) yield; } }
    c.big = big.length ? Float32Array.from(big) : null; c.stone = stone.length ? Float32Array.from(stone) : null; c.under = null;
    let lo = 1e9, hi = -1e9; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const y = H(X + i * 64, Z + j * 64); lo = Math.min(lo, y); hi = Math.max(hi, y); } c.y = (lo + hi) / 2; c.r = Math.hypot(CELL * .72, (hi - lo) / 2 + 10); c.bare = !land; c.ready = true; c.born = U.uTime.value;
  }

  // ---- the low growth: which plants stand together follows the place. Bare ground stays open between the clumps ----
  const SIZE = { taaibos: 1.7, fynbos: 1.35, heath: 1.7, othonna: 1.3, bietou: 2.1, dune: 2.0, grass: .95, restio: .95 }, TALL = { taaibos: .62, fynbos: .42, heath: .34, othonna: .80, bietou: .50, dune: .30, grass: .38, restio: .82 };
  const HILL = [['grass', 'taaibos', 'grass', 'bietou'], ['grass', 'grass', 'bietou', 'taaibos'], ['bietou', 'grass', 'othonna', 'grass'], ['taaibos', 'grass', 'grass', 'dune']], SHORE = [['dune', 'dune', 'bietou', 'grass'], ['bietou', 'dune', 'taaibos', 'grass'], ['dune', 'grass', 'dune', 'bietou'], ['grass', 'dune', 'bietou', 'grass']];
  function* undergrow(c, M) {
    const X = c.x, Z = c.z, { aux, colour, road } = tools(c, M), out = [], R = rng((hash2(X | 0, Z | 0) * 4294967295 ^ 0x5bd1e995) >>> 0), g0 = c.g0;
    if (!c.bare) for (let v = 0; v < CELL; v += STEP) { for (let u = 0; u < CELL; u += STEP) {
        const x = X + u + R() * STEP, z = Z + v + R() * STEP, o = R(), f = R(), b = R(), [s, sand, rock] = aux(x, z); if (s < (c.calm ? 22 : 5)) continue; const reed = false, veg = clamp(1.12 - sand * 1.15 - rock * .42), dn = towns.density(x, z), a = noise2(x / 9.5 + 11, z / 9.5), e = noise2(x / 27, z / 27 + 5), cl = a * .55 + e * .45;
        const p = reed ? smooth(.38, .46, noise2(x / 26, z / 26) * .8 + a * .2) * smooth(30, 18, s) : (veg * (.10 + .84 * smooth(.32, .50, cl)) + (sand > .45 && s > 18 && s < 160 ? .16 * smooth(.50, .62, cl) : 0)) * (1 - Math.min(1, dn * 2.2) * .8); if (o > p) continue; const y = H(x, z); if (y - LV(x, z) < (reed ? .55 : 1.3) || towns.reserved(x, z) || towns.blocked(x, z) || road(x, z) || c.taken.some(t => (t[0] - x) ** 2 + (t[1] - z) ** 2 < t[2] ** 2 * .5)) continue;
        const patch = noise2(x / 38 + 21, z / 38) * .7 + noise2(x / 11, z / 11 + 9) * .3, set = (s < 420 && y < 45 ? SHORE : HILL)[clamp((patch - .24) / .52 * 4 | 0, 0, 3)], k = reed ? (f < .72 ? 'grass' : 'taaibos') : set[f < .46 ? 0 : f < .72 ? 1 : f < .88 ? 2 : 3], near = lerp(.62, 1, smooth(10, 220, s)); let w = SIZE[k] * (.55 + .7 * b + .5 * b ** 6) * near, h = w * TALL[k] * (.75 + .5 * R()); if (reed) { h = .8 + .8 * b; w = 1.9 + 1.1 * R(); } else h *= lerp(.75, 1, near);
        const [nx, nz] = slopeAt(x, z); plant(out, c, k, x, y - .04 - .10 * w * Math.hypot(nx, nz), z, h, w, R(), R(), reed ? .60 : clamp(lerp(1, lumOf(colour(x, z)) / g0, .5) * lerp(.92, 1.06, e), .74, 1.2), s < 500 ? .06 + .22 * R() : .04, nx, nz); if (reed) for (let q = 0; q < 3; q++) { if (q) plant(out, c, k, x + (R() - .5) * 3, y - .05, z + (R() - .5) * 3, h * (.75 + .5 * R()), w * (.8 + .6 * R()), R(), R(), .55 + .2 * a, .1, nx, nz); const n = out.length; out[n - 5] *= .98; out[n - 6] *= .92; } } if ((v / STEP | 0) % 4 === 3) yield; }
    c.under = Float32Array.from(out); c.sprout = U.uTime.value;
  }

  // ---- choosing what to draw ----
  const cells = new Map(), ball = new THREE.Sphere(), look = new THREE.Vector3(), aim = new THREE.Vector3(), wide = new THREE.PerspectiveCamera(), pv = new THREE.Matrix4(), fr = new THREE.Frustum(); let job = null, tick = 0, sig = '', next = 0, fading = 0;
  function collect() { // cells of 128 m that the lens can see and resolve, nearest to the middle of the picture first
    const p = camera.position, zoom = 50 / camera.fov, px = U.uPixel.value, far = Math.min(REACH * clamp(zoom, 1, 22), 12 / (px * SEEN)), out = []; camera.getWorldDirection(look); const k = look.y < -.005 ? Math.min(far, p.y / -look.y) : far * .6; aim.copy(p).addScaledVector(look, k);
    wide.fov = Math.min(110, camera.fov * 1.25 + 1.5); wide.aspect = camera.aspect; wide.near = 1; wide.far = far + 200; wide.updateProjectionMatrix(); wide.matrixWorldInverse.copy(camera.matrixWorldInverse); fr.setFromProjectionMatrix(pv.multiplyMatrices(wide.projectionMatrix, wide.matrixWorldInverse));
    const test = (i, j) => { const x = (i + .5) * CELL, z = (j + .5) * CELL, id = i + '_' + j, c = cells.get(id), y = c?.ready ? c.y : terrain.heightAt(x, z), d = Math.hypot(x - p.x, y - p.y, z - p.z); if (d > far + 90) return; ball.center.set(x, y, z); ball.radius = c?.ready ? c.r : 100; if (!fr.intersectsSphere(ball)) return; out.push([i, j, d, Math.hypot(x - aim.x, z - aim.z) + d * .3, c, id]); };
    if (zoom < 3) { const n = Math.ceil(far / CELL), ci = Math.floor(p.x / CELL), cj = Math.floor(p.z / CELL); for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) if (i * i + j * j <= (n + 1) ** 2) test(ci + i, cj + j); }
    else { const seen = new Set(), hx = look.x, hz = look.z, l = Math.hypot(hx, hz) || 1e-3, half = Math.tan(camera.fov * Math.PI / 360) * Math.max(camera.aspect, 1); for (let d = 60; d < far; d += CELL * .5) { const w = Math.ceil(d * half * 1.4 / CELL) + 1; for (let s = -w; s <= w; s++) { const x = p.x + hx / l * d - hz / l * s * CELL, z = p.z + hz / l * d + hx / l * s * CELL, i = Math.floor(x / CELL), j = Math.floor(z / CELL), id = i * 100003 + j; if (!seen.has(id)) { seen.add(id); test(i, j); } } } }
    return out.sort((a, b) => a[3] - b[3]);
  }
  // the shadow of the mountains (surface.js: mountainShade), at the four corners of a cell
  function skyline(c, out) {
    const m = towns.skins.get(c.tile); if (!m) { out.fill(255); return; } const g = m.geometry, a = g.attributes.hz.array, n = Math.round(S / g.attributes.position.array[3]), d = U.uSunDir.value, az = Math.atan2(d.x, -d.z) * 57.29578, k = clamp((118 - az) / 13, 0, 2), e = d.y / Math.max(Math.hypot(d.x, d.z), .001) + .004, X = m.position.x, Z = m.position.z;
    for (let q = 0; q < 3; q++) { const i = (Math.round((c.z + (q >> 1) * CELL - Z) / S * n) * (n + 1) + Math.round((c.x + (q & 1) * CELL - X) / S * n)) * 4, h = (k < 1 ? lerp(a[i], a[i + 1], k) : lerp(a[i + 1], a[i + 2], k - 1)) / 255; out[q] = 255 * smooth(h - .012, h + .022, e); }
  }
  const sky4 = new Float32Array(4), SKY = (x, z) => { const u = x / CELL, v = z / CELL; return (sky4[0] * (1 - u) + sky4[1] * u) * (1 - v) + (sky4[2] * (1 - u) + sky4[3] * u) * v; };
  function refill(list) {
    const p = camera.position, px = U.uPixel.value, ox = Math.round(p.x / 1024) * 1024, oz = Math.round(p.z / 1024) * 1024, E = pv.elements, mx = 15 * wide.projectionMatrix.elements[0], my = 15 * wide.projectionMatrix.elements[5]; group.position.set(ox, 0, oz); group.updateMatrixWorld(true); for (const q of stones) for (const a of q) a.n = 0; let n = 0, full = false, fullS = false; const used = [0, 0, 0];
    const seen = (x, y, z) => { const w = E[3] * x + E[7] * y + E[11] * z + E[15]; return Math.abs(E[0] * x + E[4] * y + E[8] * z + E[12]) < w + mx && Math.abs(E[1] * x + E[5] * y + E[9] * z + E[13]) < w + my; };
    const { iP, iQ, iC, iG } = plants.attributes, aP = iP.array, aQ = iQ.array, aC = iC.array, aG = iG.array;
    const sow = (c, l, born, dx, dz) => { for (let i = 0; i < l.length; i += PF) { const x = c.x + l[i], y = l[i + 1], z = c.z + l[i + 2], h = l[i + 3], w = l[i + 4], d = Math.sqrt((x - p.x) ** 2 + (y - p.y) ** 2 + (z - p.z) ** 2); if (Math.max(h, w * .5) < lim * px * d || !seen(x, y, z)) continue; if (n >= CAP) { full = true; return; }
        const a = n++ * 4; aP[a] = dx + l[i]; aP[a + 1] = y; aP[a + 2] = dz + l[i + 2]; aP[a + 3] = h; aQ[a] = w; aQ[a + 1] = l[i + 6]; aQ[a + 2] = l[i + 5]; aQ[a + 3] = SKY(l[i], l[i + 2]) / 255; aC[a] = l[i + 8]; aC[a + 1] = l[i + 9]; aC[a + 2] = l[i + 10]; aC[a + 3] = l[i + 7]; aG[a] = l[i + 11]; aG[a + 1] = l[i + 12]; aG[a + 2] = born; aG[a + 3] = l[i + 13]; } };
    const order = list.filter(e => e[4]?.ready).sort((a, b) => a[2] - b[2]);
    for (const e of order) { const c = e[4], dx = c.x - ox, dz = c.z - oz; skyline(c, sky4); if (c.big) sow(c, c.big, c.born, dx, dz); if (c.under && 2.4 / (px * Math.max(20, e[2] - 90)) > lim) sow(c, c.under, c.sprout, dx, dz);
      if (c.stone) { const l = c.stone; for (let i = 0; i < l.length; i += RF) { const x = c.x + l[i], y = l[i + 1], z = c.z + l[i + 2], w = l[i + 4], s = w / (px * Math.hypot(x - p.x, y - p.y, z - p.z)); if (s * .6 < limS || !seen(x, y, z)) continue; let q = s > 150 ? 0 : s > 34 ? 1 : 2; const k = l[i + 5]; while (q < 3 && used[q] >= ROCKS[q]) q++; if (q > 2) { fullS = true; continue; } used[q]++; const t = stones[k][q], a = t.n++ * 4, { iP, iQ, iC } = t.attributes;
          iP.array[a] = dx + l[i]; iP.array[a + 1] = y; iP.array[a + 2] = dz + l[i + 2]; iP.array[a + 3] = l[i + 3]; iQ.array[a] = w; iQ.array[a + 1] = l[i + 6]; iQ.array[a + 2] = l[i + 7]; iQ.array[a + 3] = SKY(l[i], l[i + 2]) / 255; for (let m = 0; m < 4; m++) iC.array[a + m] = l[i + 8 + m]; } }
    }
    plants.n = n; plants.commit(); if (plants.soil) plants.soil.visible = n > 0; stats.near = stats.far = stats.stones = 0; stats.plants = n; stats.tris = n * (plants.soil ? 6 : 4); for (const q of stones) for (const a of q) { a.commit(); stats.stones += a.n; stats.tris += a.n * a.tris; }
    // more than the budget: the smallest go first, everywhere, not the farthest cells
    if (full) { lim = Math.min(SEEN * 5, lim * 1.15); fading = Math.max(fading, 1); } else if (n < CAP * .7 && lim > SEEN) { lim = Math.max(SEEN, lim * .94); fading = Math.max(fading, 1); } if (fullS) { limS = Math.min(SEEN * 6, limS * 1.2); fading = Math.max(fading, 1); } else if (used[2] < ROCKS[2] * .6 && limS > SEEN) { limS = Math.max(SEEN, limS * .93); fading = Math.max(fading, 1); } nature.uSeen.value = stats.lim = lim; nature.uStone.value = limS;
  }
  // ---- cars ----
  const NCAR = [10, 22, 40][L], cars = [], cm = []; let roads = null, carT = 0; const CP = [[.60, .60, .58], [.60, .60, .58], [.42, .43, .44], [.42, .43, .44], [.16, .17, .18], [.03, .03, .035], [.30, .03, .025], [.03, .07, .20], [.25, .22, .17], [.60, .60, .58]].map(c => new THREE.Color(...c));
  function layRoads() {
    roads = towns.info.roads.map(r => { const p = [[r[1], r[2]]]; for (let i = 3; i < r.length; i += 2) { const l = p[p.length - 1]; p.push([l[0] + r[i], l[1] + r[i + 1]]); } const d = [0]; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; p.forEach((q, i) => { if (i) d.push(d[i - 1] + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1])); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); z0 = Math.min(z0, q[1]); z1 = Math.max(z1, q[1]); }); return { w: r[0], p, d, L: d[d.length - 1], x0, x1, z0, z1 }; });
    const paint = carPaint();
    for (let s = 0; s < 3; s++) { const m = new THREE.InstancedMesh(carModel(s), paint, NCAR); m.count = 0; m.frustumCulled = false; m.castShadow = m.receiveShadow = true; m.setColorAt(0, CP[0]); m.instanceColor.setUsage(THREE.DynamicDrawUsage); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); group.add(m); cm.push(m); }
  }
  const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), e4 = new THREE.Euler(0, 0, 0, 'YXZ'), one = new THREE.Vector3(1, 1, 1), v4 = new THREE.Vector3(), pA = [0, 0], pB = [0, 0];
  const along = (r, s, out) => { s = clamp(s, 0, r.L); let i = r.hint || 0; if (r.d[i] > s) i = 0; while (i < r.d.length - 2 && r.d[i + 1] < s) i++; r.hint = i; const f = (s - r.d[i]) / Math.max(.01, r.d[i + 1] - r.d[i]); out[0] = lerp(r.p[i][0], r.p[i + 1][0], f); out[1] = lerp(r.p[i][1], r.p[i + 1][1], f); return out; };
  function drive(dt, zoom) {
    const p = camera.position, cx = zoom > 1.5 ? aim.x : p.x + look.x * 350, cz = zoom > 1.5 ? aim.z : p.z + look.z * 350, R = 1100;
    if ((carT -= dt) < 0) { carT = 1; for (let i = cars.length - 1; i >= 0; i--) if (Math.hypot(cars[i].x - cx, cars[i].z - cz) > R * 1.5) cars.splice(i, 1);
      for (let tries = 0; tries < 60 && cars.length < NCAR; tries++) { const r = roads[Math.random() * roads.length | 0]; if (!r) break; if (r.x1 < cx - R || r.x0 > cx + R || r.z1 < cz - R || r.z0 > cz + R) continue; const s = Math.random() * r.L; along(r, s, pA); const d = Math.hypot(pA[0] - cx, pA[1] - cz); if (d > R || d < (tick > 200 ? 240 : 0)) continue; if (cars.some(c => c.r === r && Math.abs(c.s - s) < 26)) continue; const dir = Math.random() < .5 ? 1 : -1; cars.push({ r, s, dir, v: [11, 15, 20, 28][r.w] * (.85 + .3 * Math.random()), x: pA[0], z: pA[1], st: Math.random() < .4 ? 0 : Math.random() < .55 ? 1 : 2, c: CP[Math.random() * CP.length | 0] }); } }
    for (const m of cm) m.count = 0; const px = U.uPixel.value; let n = 0;
    for (const c of cars) { c.s += c.v * c.dir * dt; if (c.s < 0 || c.s > c.r.L) { c.s = clamp(c.s, 0, c.r.L); c.dir *= -1; } along(c.r, c.s - 2 * c.dir, pA); along(c.r, c.s + 2 * c.dir, pB); let dx = pB[0] - pA[0], dz = pB[1] - pA[1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const off = c.r.w > 2 ? 1.9 : 1.75; c.x = (pA[0] + pB[0]) / 2 + dz * off; c.z = (pA[1] + pB[1]) / 2 - dx * off; // South Africa keeps left
      const d = Math.hypot(c.x - p.x, p.y, c.z - p.z); if (4.4 / (px * d) < 5) continue; const y0 = terrain.heightAt(c.x - dx * 1.3, c.z - dz * 1.3), y1 = terrain.heightAt(c.x + dx * 1.3, c.z + dz * 1.3); e4.set(-Math.atan2(y1 - y0, 2.6), Math.atan2(dx, dz), 0); m4.compose(v4.set(c.x - group.position.x, (y0 + y1) / 2 + .06, c.z - group.position.z), q4.setFromEuler(e4), one); const m = cm[c.st]; m.setMatrixAt(m.count, m4); m.setColorAt(m.count++, c.c); n++; }
    for (const m of cm) { m.visible = m.count > 0; if (m.count) { m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = true; } } stats.cars = n;
  }
  let ready = false; const last = new THREE.Vector3(), gaze = new THREE.Vector3();
  const wants = (c, d) => !c.under && !c.bare && 2.4 / (U.uPixel.value * Math.max(20, d - 90)) > lim;
  function update(dt, t, env) {
    const T0 = performance.now(); if (!towns.info || lost) return; if (!ready) { ready = true; layRoads(); return; }
    if (!made) { const e = T0 + (dt ? 3 : 20); while (performance.now() < e) { const s = prep.next(); if (s.done || s.value) break; } return; }
    tick++; uSun.value = nature.uSun.value = smooth(.0, .06, U.uSunDir.value.y); nature.uEye.value.copy(camera.position); const list = collect(), zoom = 50 / camera.fov;
    // tiles to read: one at a time. When their aerial photograph has faded in, once more
    if (!reading && tick % 2 === 0) for (const e of list) { const id = key(Math.floor(e[0] / NC), Math.floor(e[1] / NC)), M = maps.get(id), skin = towns.skins.get(id); if (!skin) continue; const u = skin.material.uniforms, fine = u.uFine.value && u.uMix.value >= 1; if (!M || fine && !M.fine) { if (M) for (const [k, c] of cells) if (c.tile === id && c !== job?.c) cells.delete(k); survey(id, skin); break; } }
    const pick = () => { for (const e of list) { const c = e[4]; if (c && (!c.ready || !wants(c, e[2]))) continue; const id = key(Math.floor(e[0] / NC), Math.floor(e[1] / NC)), t = towns.at((e[0] + .5) * CELL, (e[1] + .5) * CELL), M = maps.get(id); if (!M || t && !t.mask) continue; if (c) return { c, run: undergrow(c, M) }; const n = { x: e[0] * CELL, z: e[1] * CELL, tile: id, ready: false }; cells.set(e[5], n); e[4] = n; return { c: n, run: fill(n, M) }; } return null; };
    for (const end = performance.now() + (dt ? 2 : 30); performance.now() < end;) { job ??= pick(); if (!job) break; if (job.run.next().done) { job = null; sig = ''; } }
    if (tick % 90 === 0) { const p = camera.position; for (const [id, c] of cells) if (c.ready && c !== job?.c && Math.hypot(c.x - p.x, c.z - p.z) > 6500) cells.delete(id); for (const id of maps.keys()) { const [i, j] = id.split('_').map(Number); if (Math.hypot((i + .5) * S - p.x, (j + .5) * S - p.z) > 7000) maps.delete(id); } for (const [id, q] of images) if (tick - q.at > 3000) images.delete(id); }
    let s = camera.fov.toFixed(1); for (const e of list) if (e[4]?.ready) s += e[5]; const turned = gaze.dot(look) < Math.cos(camera.fov * .0017), moved = last.distanceTo(camera.position) > 15; if (s !== sig || (turned || moved) && tick % 4 === 0 || fading && tick % 3 === 0) { if (fading) fading--; sig = s; last.copy(camera.position); gaze.copy(look); refill(list); } stats.cells = list.length;
    if (dt) drive(dt, zoom);
    if (dt && t > next) { next = t + 1.1 + Math.random() * 2.4; const near = list.filter(e => e[4]?.surf?.length && e[2] < 1600).slice(0, 6); if (near.length) { const c = near[Math.random() * near.length | 0][4], [x, z, r] = c.surf[Math.random() * c.surf.length | 0]; fx.splash(x, z, r * .9, 1.2 + 2.6 * Math.random() * Math.random() * r * .5, .8); fx.mark('foam', x, z, r * 1.8, r * 1.4, 7, { opacity: .7 }); } } // a swell bursts on a rock
    const ms = performance.now() - T0; stats.ms += (ms - stats.ms) * .05; if (ms > stats.worst && dt) { stats.worst = ms; stats.at = tick; }
  }
  return { update, stats, group, cells, maps, cars, get nature() { return nature; }, get pools() { return [plants && 'plants ' + plants.n, ...stones.map((q, k) => STONE[k] + ' ' + q.map(a => a.n + 'x' + Math.round(a.tris)).join(' '))]; } };
}
