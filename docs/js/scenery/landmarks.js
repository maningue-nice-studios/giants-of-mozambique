// The places: the airport where it all begins, Tofo beach, the Barra light and sandbanks, Ilha dos Porcos, the pier of Inhambane. Craft and manner after the scenery of Mabamba by soldierinwhite (GPL-3.0).
// Sites are built when the aeroplane comes near, a few milliseconds at a time.
import * as THREE from 'three';
import { Builder, mesh, instances, place, skyline } from './landmarks/kit.js';
import { loadSkins } from './landmarks/skins.js';
import { planeGeo } from './landmarks/airfield.js';
import { loadNature } from './nature.js';
import { geo } from './landmarks/parts.js';
import { PATH } from '../which.js';
import { PLACE } from '../place.js';
import * as Mo from './landmarks/models.js';
import { rng, quality } from '../shared.js';
const { SITES, KEEP, RUNWAY } = await import(PATH + 'sites.js');
export const KEEP_OUT = SITES.flatMap(s => (KEEP[s.name] || []).map(([x, z, r]) => ({ x: s.xz[0] + x, z: s.xz[1] + z, r })));
{ const p = { x: SITES[0].xz[0], z: SITES[0].xz[1] }; RUNWAY.start = { x: p.x + RUNWAY.a[0], z: p.z + RUNWAY.a[1] }; RUNWAY.end = { x: p.x + RUNWAY.b[0], z: p.z + RUNWAY.b[1] }; } export { RUNWAY }; // true threshold ends and heading of the runway
const V3 = THREE.Vector3;

// exact ground, whatever the terrain has streamed so far: the 8 m height tiles are read directly
function ground(terrain) { const T = new Map(), load = k => { if (!T.has(k)) { const e = { h: null, p: null }; T.set(k, e); e.p = terrain.has.f.has(k) ? terrain.bytes('f/' + k + '.bin').then(b => { const a = new Int16Array(b.buffer, 0, 129 * 129); let p = 0; for (let i = 0; i < a.length; i++) p = a[i] = (a[i] + p) << 16 >> 16; e.h = a; }).catch(() => {}) : Promise.resolve(); } return T.get(k).p; };
  const sky = (x, z) => { const k = Math.floor(x / 4096) + '_' + Math.floor(z / 4096), id = 's' + k; if (!T.has(id)) { const e = { h: null }; T.set(id, e); e.p = terrain.has.h.has(k) ? terrain.bytes('h/' + k + '.bin').then(b => { const n = 129 * 129, a = b.slice(n * 2, n * 5); for (let q = 0; q < 3; q++) { let p = 0; for (let i = 0; i < n; i++) p = a[q * n + i] = (a[q * n + i] + p) & 255; } e.h = a; }).catch(() => {}) : Promise.resolve(); } return T.get(id).p; };
  return { load: (x, z, r) => { const w = []; for (let j = Math.floor((z - r) / 1024); j <= Math.floor((z + r) / 1024); j++) for (let i = Math.floor((x - r) / 1024); i <= Math.floor((x + r) / 1024); i++) w.push(load(i + '_' + j)); w.push(sky(x, z)); return Promise.all(w); }, sky, skyAt(x, z) { const I = Math.floor(x / 4096), J = Math.floor(z / 4096), a = T.get('s' + I + '_' + J)?.h, o = new V3(); if (!a) return o; const i = Math.min(127, Math.round((x / 4096 - I) * 128)), j = Math.min(127, Math.round((z / 4096 - J) * 128)), k = j * 129 + i, n = 129 * 129; return o.set(a[k] / 255, a[n + k] / 255, a[n * 2 + k] / 255); }, drop() { T.clear(); },
    at(x, z) { const I = Math.floor(x / 1024), J = Math.floor(z / 1024), a = T.get(I + '_' + J)?.h; if (!a) return terrain.heightAt(x, z); const fx = (x / 1024 - I) * 128, fz = (z / 1024 - J) * 128, i = Math.min(127, fx | 0), j = Math.min(127, fz | 0), u = fx - i, v = fz - j, k = j * 129 + i; return ((a[k] * (1 - u) + a[k + 1] * u) * (1 - v) + (a[k + 129] * (1 - u) + a[k + 130] * u) * v) / 10; } }; }

const PAINT = ['#b9bab7', '#a7abad', '#d3d1c9', '#34383c', '#6e2a28', '#33496a', '#80858a', '#cfccc2', '#8a7f6a', '#4a5a52', '#d8d6ce'];
function byKind(r, list) { let last = -1; const by = [0, 1, 2, 3, 4, 5].map(() => []); for (const o of list) { let k; do k = [0, 1, 3, 4, 5, 0, 5, 3, 2, 4][r() * 10 | 0]; while (k === last); last = k; Object.assign(o, { a: PAINT[r() * PAINT.length | 0], s: .96 + r() * .08, kind: k }); by[k].push(o); } return by; }

// Cars that drive along a road which nothing crosses. path: [[x, y, z], ...]; lanes: [[metres to the right of the path, 1 along it or -1 against it, metres a second], ...]; gap: metres from car to car, on average.
// Each keeps its own speed until it comes up behind a slower one. Who reaches the end of the road starts again at the other end.
function traffic(r, path, lanes, gap) {
  const D = [0]; for (let i = 1; i < path.length; i++) D.push(D[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][2] - path[i - 1][2])); const L = D[D.length - 1], n = Math.round(L / gap);
  const right = path.map((_, i) => { const a = path[Math.max(0, i - 1)], c = path[Math.min(path.length - 1, i + 1)], l = Math.hypot(c[0] - a[0], c[2] - a[2]) || 1; return [-(c[2] - a[2]) / l, (c[0] - a[0]) / l]; });
  const rows = lanes.map(([off, dir, v]) => Array.from({ length: n }, (_, i) => ({ off, dir, u: (i + .15 + .7 * r()) * L / n, v: v * (.85 + .3 * r()), rx: 0, ry: 0 }))); // u: metres driven along the lane
  function put(c) { const s = c.dir > 0 ? c.u : L - c.u; let i = c.i || 0; while (i < D.length - 2 && D[i + 1] < s) i++; while (i > 0 && D[i] > s) i--; c.i = i; const f = (s - D[i]) / (D[i + 1] - D[i]), a = path[i], b = path[i + 1], p = right[i], q = right[i + 1], ox = p[0] + (q[0] - p[0]) * f, oz = p[1] + (q[1] - p[1]) * f;
    c.x = a[0] + (b[0] - a[0]) * f + ox * c.off; c.y = a[1] + (b[1] - a[1]) * f + .02; c.z = a[2] + (b[2] - a[2]) * f + oz * c.off; c.ry = Math.atan2(oz * c.dir, -ox * c.dir); c.rx = -Math.atan2((b[1] - a[1]) * c.dir, D[i + 1] - D[i]); }
  rows.flat().forEach(put); const fleets = byKind(r, rows.flat()).filter(l => l.length).map(list => { const m = instances(geo['car' + list[0].kind](), list); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.boundingSphere.radius += gap * 2; return { m, list }; });
  return { rows, fleets, length: L, update(dt) {
    for (const row of rows) row.forEach((c, i) => { const o = row[(i + 1) % row.length], room = (o.u - c.u + L) % L; c.now = Math.min(c.v, Math.max(0, (room - 8) / 1.4)); }); // a second and a half behind the one in front
    for (const row of rows) for (const c of row) { c.u += c.now * dt; if (c.u >= L) c.u -= L; put(c); } for (const { m, list } of fleets) { list.forEach((c, i) => place(m, i, c)); m.instanceMatrix.needsUpdate = true; } } };
}

export async function create(ctx) {
  await loadSkins(ctx.view?.renderer); const { scene, camera, terrain, flight, fx, sound } = ctx, G = ground(terrain), items = [], sites = []; let job = null, buildMs = 0;
  for (const def of SITES) { const p = { x: def.xz[0], z: def.xz[1] }, group = new THREE.Group(); group.name = def.name; group.position.set(p.x, 0, p.z); group.visible = false; scene.add(group); const S = { def, x: p.x, z: p.z, group, fx, r: rng(def.name.length * 131 + def.name.charCodeAt(0)), state: 0, fleets: [], traffics: [], parts: [], H: (x, z) => G.at(p.x + x, p.z + z),
      add(m, far = 1e9) { group.add(m); S.parts.push([m, far, 0]); return m; },
      lod(m, from, far) { group.add(m); S.parts.push([m, far, from]); return m; }, // drawn only between two distances
      boats(g, list, far, sway) { for (const o of list) { o.y ??= 0; o.p = S.r() * 9; o.ry0 = o.ry || 0; } const m = instances(g, list); S.add(m, far); S.fleets.push({ m, list, sway }); return m; },
      cars(list, far) { for (const l of byKind(S.r, list.map(o => ({ y: S.H(o.x, o.z), ...o })))) if (l.length) S.add(instances(geo['car' + l[0].kind](), quality.level ? l : l.filter((_, i) => i % 2 < 1)), far); },
      traffic(path, lanes, far, gap) { const T = traffic(S.r, path, lanes, gap); for (const f of T.fleets) S.add(f.m, far); S.traffics.push(T); }, // cars that drive: see traffic()
      rocks(list) { // [[kind, x, z, { width, height, turn, tint, y }], ...]: scanned stones, in the same way
        if (list.length) loadNature({ renderer: ctx.view.renderer }).then(N => { for (const kind of new Set(list.map(q => q[0]))) { const own = list.filter(q => q[0] === kind), p = N.rocks(kind, own.length); for (const [, x, z, o = {}] of own) p.add(x, o.y ?? S.H(x, z) - .3, z, o); p.commit(); S.parts.push([p.mesh, S.def.far, 0]); group.add(p.mesh); p.mesh.updateMatrixWorld(); } }).catch(e => console.warn('rocks', e.message)); },
      plants(list) { // [[kind, x, z, { width, height, tint, y }], ...]: scanned plants, set when their pictures have come
        if (list.length) loadNature({ renderer: ctx.view.renderer }).then(N => { const p = N.plants(list.length); for (const [k, x, z, o = {}] of list) p.add(k, x, (o.y ?? S.H(x, z)) - .05, z, o); p.commit(); S.parts.push([p.group, S.def.far, 0]); group.add(p.group); p.group.traverse(q => { q.updateMatrixWorld(); }); }).catch(e => console.warn('plants', e.message)); } }; sites.push(S);
    if (def.id) { const c = new V3(p.x, 6, p.z); let pts = null; const it = { id: def.id, group: null, center: c, reach: def.reach, size: def.size, visible: 1, points: () => pts || (S.state === 2 ? (pts = def.points(S).map(q => new V3(p.x + q[0], q[1], p.z + q[2])), c.copy(pts[0]).lerp(pts[pts.length - 1], .35), pts) : [c]) }; if (def.facing) { const f = new V3(...def.facing).normalize(); it.facing = out => out ? out.copy(f) : f; } S.item = it; items.push(it); } }
  function* work(S) { S.b = new Builder(S.def.name.length + 3); S.g = new Builder(S.def.name.length + 9); S.g.bias = .35; const t = (S.def.build || function* () {}).call(S.def, S); while (!t.next().done) yield; if (S.b.n) { yield; S.group.add(mesh(S.b, { receive: !S.def.flat })); } if (S.g.n) { yield; S.group.add(mesh(S.g, { ground: true })); } S.b = S.g = null; S.state = 2; S.item?.points(); const hz = G.skyAt(S.x, S.z); if (S.def.flat) hz.multiplyScalar(.8); S.group.traverse(o => { if (o.isMesh) skyline(o, hz); }); S.group.traverse(o => { o.updateMatrixWorld(); if (o.isInstancedMesh || o === S.group) o.matrixAutoUpdate = false; }); }
  let city = null; if (PLACE.city) import('./skyline.js').then(m => m.skyline(ctx)).then(f => { city = f; }).catch(e => console.warn('skyline', e.message));
  function update(dt, t, env) {
    const cam = camera.position; city?.();
    for (const S of sites) { const d = Math.hypot(S.x - cam.x, S.z - cam.z), far = S.def.far * [.7, .9, 1][quality.level]; S.d = d; if (d < far + 800 && S.state === 0) { S.state = 1; G.load(S.x, S.z, S.def.r).then(() => { S.gen = work(S); }); } const on = S.state === 2 && d < far; S.group.visible = on; if (!on) continue; const zoom = Math.max(1, Math.min(6, 38 / camera.fov)) ; const zk = Math.max(.45, zoom * .4); for (const [m, f, near] of S.parts) m.visible = d < f * zk && d >= near * zk;
      for (const T of S.traffics) if (T.fleets.some(f => f.m.visible)) T.update(Math.min(dt, .1));
      if (d < 3000) { for (const f of S.fleets) if (f.m.visible) { f.list.forEach((o, i) => { const k = f.sway, q = o.p; o.y = .05 * k * Math.sin(t * .9 + q); o.rz = .045 * k * Math.sin(t * 1.15 + q * 1.7); o.rx = .022 * k * Math.sin(t * .8 + q * 2.3); o.ry = o.ry0 + .05 * k * Math.sin(t * .13 + q); place(f.m, i, o); }); f.m.instanceMatrix.needsUpdate = true; } if (d < 1800) S.def.update?.(dt, t, S); } }
    // one site at a time, at most a few milliseconds of building per frame
    if (!job) { let b = null; for (const S of sites) if (S.gen && (!b || S.d < b.d)) b = S; if (b) { job = b.gen; b.gen = null; } }
    if (job) { const t0 = performance.now(); do { const s0 = performance.now(); if (job.next().done) { job = null; break; } buildMs = Math.max(buildMs, performance.now() - s0); } while (performance.now() - t0 < 4); }
  }
  return { items, update, sites, RUNWAY, KEEP_OUT, get stats() { return { longest: Math.round(buildMs), built: sites.filter(s => s.state === 2).map(s => { let n = 0, d = 0; s.group.traverse(o => { if (o.isMesh) { d++; n += o.geometry.index.count / 3 * (o.count ?? 1); } }); return `${s.def.name} ${Math.round(n)} tris ${d} calls`; }) }; } };
}
function marinaModel(name) { const g = planeGeo[name]?.(); return g && instances(g, [{ x: 0, y: 0, z: 0, a: '#33507a', b: '#7d2a28' }]); }
export function buildModel(name) {
  const group = new THREE.Group(), T = { old: ['#e8e6da', '#2a6a4a'], skiff: ['#e2601a', '#d8d8d4'], cessna: ['#b01c1c', '#1c3a78'], low: ['#1c4f98', '#d8a81c'], bi: ['#d8a010', '#fff'], car0: ['#c8ccd0'], car1: ['#f0f0ec'], car2: ['#d3d1c9'], car3: ['#33496a'], car4: ['#80858a'], car5: ['#d3d1c9'], bike: ['#d8342a', '#f0f0f0'], tree0: [], tree1: [] };
  const def = SITES.find(s => s.name === name), craft = marinaModel(name); if (!def && craft) { group.add(craft); return { group, update() {}, setAction() {} }; } if (!def) { const [a, b] = T[name]; group.add(instances(geo[name](), [{ x: 0, y: 0, z: 0, a, b }])); return { group, update() {}, setAction() {} }; }
  const S = { def, group, r: rng(5), b: new Builder(4), g: new Builder(5), plants() {}, rocks() {}, H: () => 2, add: m => group.add(m), cars() {}, traffic() {}, lod: (m, a) => { if (!a) group.add(m); return m; }, boats: (g, l) => { const m = instances(g, l); group.add(m); return m; }, fx: null }; for (const _ of def.build?.(S) || []); if (S.b.n) group.add(mesh(S.b)); if (S.g.n) group.add(mesh(S.g, { ground: true })); return { group, update() {}, setAction() {} };
}
