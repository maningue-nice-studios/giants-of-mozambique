// Life at the water's edge: the riding horses on the beach, and the vervet monkeys of the dune forest.
import { PLACE } from '../place.js';
import * as THREE from 'three';
import { clamp, lerp, smooth, noise2, angleDelta, rng as seeded, U } from '../shared.js';
import { species } from './shoremodels.js';
import { Crowd, later, work, rockScans } from './shorekit.js';
import { wet } from '../world/fx.js';
import { foam } from './fish.js';
const { sin, cos, PI, min, max, abs, hypot, floor } = Math, TAU = PI * 2, fr = x => x - floor(x), run = g => { let r; do r = g.next(); while (!r.done); return r.value; };

export async function create(ctx) {
  const { scene, camera, terrain, fx, quality, sound, flight } = ctx, L = quality.level, R = ctx.rng ?? seeded(41), items = [], sites = [], v0 = new THREE.Vector3(), amt = [.3, .62, 1][L];
  const rr = (a, b) => a + (b - a) * R(), pick = a => a[R() * a.length | 0];
  const renderer = ctx.view?.renderer ?? ctx.renderer; await rockScans(renderer, L);
  const wetFn = clear => m => wet(m, { clear });

  // ---------- a place: asleep until the aeroplane comes near, then built a little at a time ----------
  function site(x, z, reach, build) { const g = new THREE.Group(); g.position.set(x, 0, z); g.visible = false; g.updateMatrixWorld(); scene.add(g); const s = { g, x, z, reach, build, ready: false, asked: false, crowds: [], ticks: [], settle: [], next: 0, d: 1e9 }; sites.push(s); return s; }
  const own = (s, c) => { s.crowds.push(c); return c; };
  // crowds of more than 150: few fine models, the rest coarse, and one cheap body throws the shadows
  function crowd(s, S, n, o = {}) { const big = n > 150, t = S.tiers.map((q, k) => ({ ...q, px: big && k === 1 ? 84 : big && k === 2 ? 34 : q.px, shadow: !o.wet && !big && k < (L > 1 ? 4 : 3) })), caps = [[1, 3, 60, 80, 300], [2, 5, 110, 100, 300], [3, 9, 150, 110, 300]][L]; return own(s, Object.assign(new Crowd({ parent: s.g, n, tiers: t.map((q, k) => ({ ...q, cap: big ? (caps[k] ?? n) : k === 0 ? min(n, [6, 14, 30][L]) : k === 1 ? min(n, [40, 90, 160][L]) : n })), mats: o.wet ? S.wetMats(wetFn(S.length < 1 ? 1.6 : 6)) : S.mats, depth: S.depth, size: S.length, order: o.wet ? 5 : undefined, focus: big ? .7 : 0, proxy: big && L ? { geo: S.tiers[min(5, S.tiers.length - 1)].geo, cap: 280, upto: 3 } : null }), { sp: S, moving: !!o.moving })); }
  // up to 7 points on one individual of a crowd, in the world; reads the baked movement, so the head is where the head is
  const mat = new THREE.Matrix4(); function pointsOn(s, c, i, out) { const S = c.sp, o = i * 4, a = c.X[i * 2] > .5 ? c.B : c.A, u = fr(U.uTime.value * a[o + 2] + a[o + 3]), nm = Object.keys(S.rows).find(k => S.rows[k][0] === a[o]); mat.fromArray(c.M, i * 16); S.look.points.forEach(([b, p], k) => { S.bank.at(nm, u, b, p, out[k] ??= new THREE.Vector3()).applyMatrix4(mat).add(s.g.position); }); out.length = S.look.points.length; return out; }
  function item(s, id, size, extra) { const pts = [], it = { id, group: new THREE.Group(), center: new THREE.Vector3(s.x, 1, s.z), reach: s.reach, size, visible: 0, special: false, points() { return it.who && s.ready ? (pointsOn(s, it.who[0], it.who[1], pts), pts.length ? pts : [it.center]) : [it.center]; }, facing(out = new THREE.Vector3()) { if (!it.who) return out.set(0, 0, 1); const m = it.who[0].M, o = it.who[1] * 16; return out.set(m[o + 8], m[o + 9], m[o + 10]).normalize(); }, ...extra }; items.push(it); return it; }
  // of a whole colony, the individual that counts is the one the lens points at; when nobody is, the finest one (home)
  const fwd = new THREE.Vector3(); let aims = 0; function aimed(s, it, c, home, lift = .5) { let n = aims++ * 3; s.ticks.push(() => { const M = c.M; if (++n % 8 === 0) { camera.getWorldDirection(fwd); const X = camera.position.x - s.x, Y = camera.position.y, Z = camera.position.z - s.z, cur = it.who?.[1] ?? home; let best = home, bv = .02; for (let i = 0; i < c.live; i++) { const o = i * 16, x = M[o + 12] - X, y = M[o + 13] + lift - Y, z = M[o + 14] - Z, d = Math.sqrt(x * x + y * y + z * z), k = (x * fwd.x + y * fwd.y + z * fwd.z) / d; if (k < .995) continue; const off = Math.acos(min(1, k)) / (c.S[i] / c.S[home]) * (i === cur ? .6 : 1) * (i === home ? .7 : 1); if (off < bv) { bv = off; best = i; } } it.who = [c, best]; } if (it.who) { const o = it.who[1] * 16; it.center.set(s.x + M[o + 12], M[o + 13] + lift, s.z + M[o + 14]); } }); }
  const voice = (name, every, vol, at) => { let next = 2; return (t, s, v = 1) => { if (t < next || s.d > 1500) return; next = t + every * (.6 + R() * .9); sound?.(name, at(), vol * v); }; };
  const water = (x, z) => terrain.heightAt(x, z);
  // walk to where the shore is `want` metres away (+ inland), starting nearby
  function toShore(x, z, want = 0) { for (let i = 0; i < 14; i++) { const d = terrain.shoreAt(x, z) - want; if (abs(d) < 1.5) break; const e = 9, gx = terrain.shoreAt(x + e, z) - terrain.shoreAt(x - e, z), gz = terrain.shoreAt(x, z + e) - terrain.shoreAt(x, z - e), l = hypot(gx, gz); if (l < .5) break; const k = clamp(d, -25, 25) * .8 / l; x -= gx * k; z -= gz * k; } return [x, z]; }

  // a line of guide points drawn close along the wet edge of the beach, a point every 14 m, its small kinks rubbed out
  function hug(line, want = 5) { let P = []; for (let i = 0; i < line.length - 1; i++) { const a = line[i], b = line[i + 1], m = Math.max(1, Math.round(hypot(b[0] - a[0], b[1] - a[1]) / 14)); for (let k = 0; k < m; k++) P.push([a[0] + (b[0] - a[0]) * k / m, a[1] + (b[1] - a[1]) * k / m]); } P.push(line.at(-1)); P = P.map(p => toShore(p[0], p[1], want)); for (let n = 0; n < 3; n++) P = P.map((p, i) => i && i < P.length - 1 ? [(P[i - 1][0] + p[0] * 2 + P[i + 1][0]) / 4, (P[i - 1][1] + p[1] * 2 + P[i + 1][1]) / 4] : p); return P.filter((p, i) => !i || hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]) > 5); }

  // one animal unlike the next: build, age, coat
  const FIG = {
    horse: k => k === 4 ? { kind: 4, girth: rr(.78, .86), neck: .86, head: 1.02, h: 1.13, l: .84, w: .86, marks: R(), seed: R() } : { kind: k, girth: rr(.9, 1.13), neck: rr(.9, 1.16), head: rr(.96, 1.07), h: rr(.95, 1.04), l: rr(.96, 1.05), marks: R(), seed: R() },
    monkey: k => k === 1 ? { kind: 1, girth: rr(1.04, 1.14), neck: rr(1.25, 1.45), head: rr(1.08, 1.17), marks: R(), seed: R() } : k === 0 ? { kind: 0, girth: rr(.86, 1.02), neck: rr(.84, .98), head: rr(.9, .98), marks: R(), seed: R() } : { kind: k, girth: rr(.74, .88), neck: .84, head: k === 3 ? 1.3 : rr(1.08, 1.2), h: 1.04, l: rr(.9, .98), marks: R(), seed: R() } };

  // ================================================================================================ horses on the beach
  /* line: guide points along the water's edge; the band keeps `off` metres from the shore of the aerial photograph */
  function band(x, z, line, n, title) { const s = site(x, z, 3000, null), it = item(s, 'beach_horse', 2.3, title ? { title } : {});
    s.build = function* () { const S = yield* species('beach_horse'), rows = S.rows, C = crowd(s, S, n, { moving: true }), P = hug(line).map(p => new THREE.Vector3(p[0] - x, 0, p[1] - z)), cv = new THREE.CatmullRomCurve3(P), Lc = cv.getLength(), tan = new THREE.Vector3(), H = (a, b) => terrain.heightAt(s.x + a, s.z + b); it.count = n; it.visible = 1;
      const coat = [0, 1, 2, 1, 0, 3, 2, 0, 1, 2, 0], span = Lc - 46, G = Array.from({ length: n }, (_, k) => ({ s0: 8 + rr(0, 19), w: rr(-3.5, 3.5), lag: k * .13 + R() * .4, sc: k === n - 1 ? .62 : n > 7 && k === n - 3 ? .74 : rr(.93, 1.07), hd: R() * TAU, ph: R(), clip: ['graze', 'alert', 'graze2', 'graze', 'graze2', 'graze', 'alert', 'graze2', 'graze', 'graze2', 'graze'][k], rt: rr(.035, .06), v: 0, face: R() * TAU, walk: 0 })); if (n > 5) { G[n - 1].s0 = G[n - 2].s0 + 1.5; G[n - 1].w = G[n - 2].w + 1.6; G[n - 1].lag = G[n - 2].lag + .1; }
      if (n > 7) { G[n - 3].s0 = G[n - 4].s0 - 1.8; G[n - 3].w = G[n - 4].w - 1.3; G[n - 3].lag = G[n - 4].lag + .1; }
      G.forEach((p, k) => { C.form(k, FIG.horse(p.sc < .8 ? 4 : coat[k % coat.length])); const c = rr(.95, 1.5); C.tint(k, c, c * rr(.95, 1.03), c * rr(.9, 1.05)); });
      const T = 40, go = 7.5, runT = span / 7.4 + 3, ease = q => { const a = 2.2, b = runT, v = 1 / (b - a); q = clamp(q, 0, b); return q < a ? v * q * q / (2 * a) : q < b - a ? v * (q - a / 2) : 1 - v * (b - q) ** 2 / (2 * a); };
      const vo = voice('hooves', 1.6, .9, () => it.center.clone());
      s.ticks.push((dt, t) => { const cyc = (t + n) % (T * 2), back = cyc > T, q = cyc % T; let lead = 0, bv = -1, wetRun = 0;
        for (let k = 0; k < n; k++) { const p = G[k], tq = q - go - p.lag, e = ease(tq), e1 = ease(tq + .1), d = (back ? 1 - e : e) * span, v = (e1 - e) * span / .1; const at = clamp((p.s0 + d) / Lc, 0, .9999); cv.getPointAt(at, v0); cv.getTangentAt(at, tan); const w = p.w * (1 - .45 * smooth(1, 5, v)), X = v0.x - tan.z * w, Z = v0.z + tan.x * w, h = Math.atan2(tan.x, tan.z) + (back ? PI : 0), run_ = smooth(.4, 1.6, v); p.hd += angleDelta(p.hd, v > .3 ? h : p.face + sin(t * .05 + k) * .3) * min(1, dt * (v > .3 ? 4 : .5)); const g = H(X, Z), sh = terrain.shoreAt(s.x + X, s.z + Z), deep = smooth(3, -9, sh) * .24 * p.sc;
          p.ph += dt * (v < 2.4 ? v / 1.5 : v / 4) / p.sc; const gait = v < 2.4 ? 'walk' : 'canter'; C.put(k, X, g - deep, Z, p.hd, p.sc); C.clip(k, rows[p.clip], p.rt, p.lag); C.clipB(k, rows[gait], 0, fr(p.ph), run_); if (v > bv) { bv = v; lead = k; }
          if (v > 3 && deep > .05) { wetRun++; if (s.d < 1700) { p.acc = (p.acc || 0) + dt * [34, 90, 190][L] * min(1, v / 7); while (p.acc > 1) { p.acc--; const c = cos(p.hd), z_ = sin(p.hd), a = rr(-.7, .75) * p.sc, b = pick([-1, 1]) * rr(.1, .28), big = R(); if (big < .04) { fx.drop(s.x + X + z_ * a, g + .5, s.z + Z + c * a, z_ * v * .4, rr(.6, 1.6), c * v * .4, rr(.6, 1.1), .3, .95, .16, 1); continue; } fx.drop(s.x + X + z_ * a + c * b, g + .03, s.z + Z + c * a - z_ * b, z_ * v * rr(.15, .75) + c * b * rr(2, 8), rr(.8, 3.6) * (.5 + .6 * big), c * v * rr(.15, .75) - z_ * b * rr(2, 8), rr(.4, .9), .03 + .03 * big, .07 + .16 * big + .26 * big ** 8, .9 - .45 * big, 9.8); } if (R() < dt * 3.5) foam(s.x + X - sin(p.hd) * .8, s.z + Z - cos(p.hd) * .8, .8, .38, 1.8, p.hd, .6); } } }
        const o = lead * 16; if (!it.who) { it.who = [C, 0]; aimed(s, it, C, 0, 1.1); it.center.set(s.x + C.M[o + 12], C.M[o + 13] + 1.1, s.z + C.M[o + 14]); } it.special = wetRun >= max(2, n * .4); if (it.special) vo(t, s); }); };
  }

  // ================================================================================================ vervet monkeys, on the grass between the dune forest and the beach
  function troop(at, n, title) { const { x, z } = at, babies = max(1, n / 5 | 0), s = site(x, z, 2200, null), it = item(s, 'vervet_monkey', .62, title ? { title } : {});
    s.build = function* () { const S = yield* species('vervet_monkey'), rows = S.rows, H = (a, b) => terrain.heightAt(s.x + a, s.z + b), C = crowd(s, S, n + babies, { moving: true }), G = [];
      for (let k = 0; k < n; k++) { const act = k < n * .45 ? 'forage' : k < n * .7 ? 'sit' : 'walk', kid = k % 4 === 3, a = R() * TAU, d = 2 + 9 * Math.sqrt(R()); G.push({ act, x: sin(a) * d, z: cos(a) * d, hd: R() * TAU, kid, sc: kid ? rr(.36, .44) : rr(.54, .65), ph: R(), rt: rr(.06, .10), groom: act === 'sit' && R() < .4, t: R() * 20, r: rr(4, 11), a: R() * TAU }); C.form(k, FIG.monkey(kid ? 2 : k % 6 === 0 ? 1 : 0)); const c = rr(.86, 1.14); C.tint(k, c, c, c * rr(.94, 1.02)); } yield;
      const mums = G.map((p, k) => k).filter(k => !G[k].kid), carry = Array.from({ length: babies }, (_, j) => { C.form(n + j, FIG.monkey(3)); C.clip(n + j, rows.sit, .09, R()); return { k: mums[(j * 2) % mums.length], sc: rr(.21, .25), side: pick([-1, 1]) }; }); // the small ones ride on their mothers, or sit against them
      it.count = n; it.visible = 1; let chase = 0; const vo = voice('monkey', 7, .8, () => it.center.clone());
      s.ticks.push((dt, t) => { const q = t % 24, on = q > 9 && q < 17; chase = clamp(chase + (on ? dt : -dt) * 1.5); // now and then two of the young ones race round the others
        G.forEach((p, k) => { let v = 0; if (p.kid && chase > 0) { const w = t * 1.05 + (k % 8) * .5, r = 6.5 + (k % 3) * 1.3, tx = sin(w) * r, tz = cos(w) * r, dx = tx - p.x, dz = tz - p.z, d = hypot(dx, dz), sp = min(6.5, d * 3) * chase; if (d > .05) { p.x += dx / d * min(d, sp * dt); p.z += dz / d * min(d, sp * dt); p.hd += angleDelta(p.hd, Math.atan2(dx, dz)) * min(1, dt * 9); } v = min(1, sp / 1.2); p.ph += dt * sp / .85 / p.sc; }
          else if (p.act === 'walk' || p.act === 'forage' && (t + p.t) % 14 < 3) { p.a += (noise2(t * .3, k * 7) - .5) * dt * 3; if (hypot(p.x, p.z) > 12) p.a += angleDelta(p.a, Math.atan2(-p.x, -p.z)) * min(1, dt * 2); p.hd += angleDelta(p.hd, p.a) * min(1, dt * 4); p.x += sin(p.hd) * .55 * dt; p.z += cos(p.hd) * .55 * dt; v = 1; p.ph += dt * .55 / .85 / p.sc; }
          C.put(k, p.x, H(p.x, p.z), p.z, p.hd, p.sc); C.clip(k, rows[p.act === 'sit' ? (p.groom ? 'groom' : 'sit') : p.act === 'forage' ? 'forage' : 'stand'], p.rt, p.t); C.clipB(k, rows.walk, 0, fr(p.ph), p.act === 'sit' && !(p.kid && chase > 0) ? 0 : v); });
        carry.forEach((c, j) => { const p = G[c.k], o = c.k * 16, S_ = sin(p.hd), C_ = cos(p.hd), sat = p.act === 'sit', up = sat ? 0 : .60 * p.sc, f = (sat ? .30 : -.16) * p.sc, a = sat ? c.side * .10 * p.sc : 0; C.put(n + j, C.M[o + 12] + S_ * f + C_ * a, C.M[o + 13] + up, C.M[o + 14] + C_ * f - S_ * a, p.hd + (sat ? PI + c.side * .5 : c.side * .15), c.sc); });
        it.special = chase > .6; if (!it.who) { it.who = [C, 0]; aimed(s, it, C, 0, .3); it.center.set(s.x + C.M[12], C.M[13] + .3, s.z + C.M[14]); } vo(t, s); }); }; }
  const spot = (km, off) => { const p = flight.path(km * 1000, new THREE.Vector3()), h = flight.headingAt(km * 1000, 100); return { x: p.x + cos(h) * off, z: p.z - sin(h) * off }; };
  for (const [x, z, n, title] of PLACE.monkeys || []) troop({ x, z }, n[L], title);
  const ride = (km, off, n, title) => { const line = Array.from({ length: 7 }, (_, i) => { const p = spot(km - .15 + i * .05, off); return [p.x, p.z]; }); band(line[3][0], line[3][1], line, n, title); };
  for (const [km, off, n, title] of PLACE.horses || []) ride(km, off, n[L], title);

  if (PLACE.herds) (await import('./savanna.js')).herds({ ctx, site, item, crowd, aimed, voice, terrain, L, rr, pick, R }); // the plains behind the bay

  let frame = 0;
  return { items, sites, update(dt, t, env) { frame++; const c = camera.position; if (work(L ? 5 : 4)) frame = 0;
      for (const s of sites) { const d = s.d = hypot(c.x - s.x, c.y, c.z - s.z), on = d < s.reach; if (on && !s.asked && (s.sea || terrain.tileAt?.(s.x, s.z) || (s.wait = (s.wait || 0) + dt) > 8)) { s.asked = true; later(s.build(), () => { s.ready = true; s.g.updateMatrixWorld(true); }); } s.g.visible = on && s.ready; if (!s.g.visible) continue; if (t > s.next) { s.next = t + (s.next ? 3 : 1); for (const f of s.settle) f(); } for (const f of s.ticks) f(dt, t, env); s.crowds.forEach((k, i) => { if (k.moving || (frame + i) % 3 === 0 || frame < 4) k.sort(camera); }); } } };
}

// studio: model=species[@clip,clip,...|all][.lod][.wet][.rate], e.g. vervet_monkey@sit,walk.0
export function buildModel(name, { rng }) {
  const [sp, ...o] = name.split('.'), [spec, list] = sp.split('@'), S = run(species(spec)), group = new THREE.Group(), lod = +(o[0] || 0), names = Object.keys(S.rows), acts = list ? (list === 'all' ? names : list.split(',')) : ['x'];
  const c = new Crowd({ parent: group, n: acts.length, tiers: [{ ...S.tiers[min(lod, S.tiers.length - 1)], px: 0 }], mats: o[1] === 'wet' ? S.wetMats(m => wet(m)) : S.mats, depth: S.depth, fine: lod < 2 ? 1 : 0, size: S.length }), w = Math.ceil(Math.sqrt(acts.length * 1.6));
  acts.forEach((a, i) => c.put(i, ((i % w) - (w - 1) / 2) * S.length * .95, 0, ((i / w | 0) - (Math.ceil(acts.length / w) - 1) / 2) * S.length * 1.25)); const cam = new THREE.PerspectiveCamera(100); cam.position.set(0, 20, 0); cam.lookAt(0, 0, .01); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  return { group, S, crowd: c, setAction(a) { if (acts.length === 1) acts[0] = S.rows[a] ? a : names[0]; }, update(dt, t) { acts.forEach((a, i) => { c.clip(i, S.rows[a], +(o[2] || .15), 0); c.X[i * 2 + 1] = o[1] === 'wet' ? .9 : 0; }); group.updateMatrixWorld(); c.sort(cam); } };
}
