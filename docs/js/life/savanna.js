// The herds of the plains: elephants, zebras, cattle and hippos, placed by PLACE.herds along the line of flight. The places, crowds and movements are those of shore.js, the bodies those of savannamodels.js.
import { smooth, angleDelta, noise2 } from '../shared.js';
import { PLACE } from '../place.js';
import { both, has } from '../i18n.js';
import { species } from './savannamodels.js';
export { buildModel } from './shore.js'; // for the studio, with these animals too
const { sin, cos, PI, min, max, hypot, floor } = Math, TAU = PI * 2, fr = x => x - floor(x);

/* herds, in world metres: { elephant: [[[x, z], number, way, title], ...], zebra and cattle: the same, hippo: [[x, z, number, title], ...] }
   way: walk (one after the other, on their round), feed (spread over the grass), drink (in a row, heads to the water: way is [x, z] of the water) */
export function herds({ ctx, site, item, crowd, aimed, voice, terrain, L, rr, pick, R }) {
  const H = (x, z) => terrain.heightAt(x, z), HERDS = PLACE.herds, told = {}, tell = it => { if (!told[it.id] && it.dist < 900 && ctx.flight.warp < .2) { told[it.id] = 1; if (has('first.' + it.id)) ctx.say?.(both('first.' + it.id), { key: 'first.' + it.id }); } }; // her first words when a herd is close by
  const FIG = {
    elephant: k => ({ kind: 0, girth: rr(.94, 1.08), head: k === 0 ? 1.06 : rr(.96, 1.04), neck: 1, h: rr(.97, 1.03), l: rr(.97, 1.03), marks: R(), seed: R() }), calfElephant: () => ({ kind: 0, girth: .96, head: 1.08, neck: 1, h: .98, l: .92, marks: R(), seed: R() }),
    zebra: () => ({ kind: 0, girth: rr(1.02, 1.16), neck: rr(.98, 1.1), head: rr(.98, 1.06), h: rr(.95, 1), l: rr(.94, 1), marks: 0, seed: R() }), calfZebra: () => ({ kind: 4, girth: .84, neck: .86, head: 1.02, h: 1.1, l: .84, w: .88, marks: 0, seed: R() }),
    cattle: () => ({ kind: [0, 0, 1, 2, 3][R() * 5 | 0], girth: rr(.88, 1.1), neck: rr(.95, 1.05), head: rr(.96, 1.04), h: rr(.95, 1.04), l: rr(.95, 1.05), marks: R(), seed: R() }), calfCattle: () => ({ kind: 4, girth: .82, neck: .9, head: 1.14, h: 1.06, l: .86, marks: R(), seed: R() }) };
  const K = { elephant: { size: 3.4, reach: 3400, scale: () => rr(.92, 1.06), calf: () => rr(.42, .66), one: 4, pace: .95, gap: 6.4, lift: 1.5, call: ['elephant', 16, 1], still: ['feed', 'stand', 'feed', 'dust', 'feed'], rate: .055 }, zebra: { size: 2.1, reach: 2800, scale: () => rr(.90, .99), calf: () => .62, one: 7, pace: 1.0, gap: 3.4, lift: 1, call: ['zebra', 20, .8], still: ['graze', 'graze2', 'graze', 'alert', 'graze2', 'graze'], rate: .045 }, cattle: { size: 2.1, reach: 2800, scale: () => rr(.92, 1.08), calf: () => rr(.55, .68), one: 6, pace: .9, gap: 3.6, lift: .9, call: ['cow', 9, .9], still: ['graze', 'graze2', 'stand', 'graze', 'graze2'], rate: .04 } };

  function herd(kind, [x, z], n, way, title) {
    const k = K[kind], s = site(x, z, k.reach, null), it = item(s, kind, k.size, title ? { title } : {}), wide = Math.sqrt(n) * k.gap * .75;
    s.build = function* () {
      const S = yield* species(kind), rows = S.rows, C = crowd(s, S, n, { moving: true }), len = { elephant: 2.1, zebra: 1.5, cattle: 1.1 }[kind], G = []; it.count = n; it.visible = 1;
      const water = Array.isArray(way) ? Math.atan2(way[0] - x, way[1] - z) : 0, round = max(46, n * k.gap / TAU * 1.35), lie = R() * TAU; // which way the round lies
      for (let i = 0; i < n; i++) { const small = i % k.one === k.one - 1 && i > 0, mum = small ? G[i - 1] : null, sc = small ? k.calf() : i === 0 && kind === 'elephant' ? 1.12 : k.scale(); let px, pz, hd;
        if (Array.isArray(way)) { const row = i % 2, a = (i - (n - 1) / 2) * k.gap * .62; px = cos(water) * a - sin(water) * (row * 3.5 + rr(0, 1.5)); pz = -sin(water) * a - cos(water) * (row * 3.5 + rr(0, 1.5)); hd = water + rr(-.25, .25); }
        else { for (let t = 0; t < 30; t++) { const a = R() * TAU, d = wide * Math.sqrt(R()) * 1.6; px = sin(a) * d * 1.5; pz = cos(a) * d; if (!G.some(q => hypot(q.x - px, q.z - pz) < k.gap * .8)) break; } hd = lie + rr(-1.1, 1.1); }
        if (mum && way !== 'walk') { hd = mum.hd + rr(-.3, .3); px = mum.x + cos(hd) * k.gap * .42; pz = mum.z - sin(hd) * k.gap * .42; }
        G.push({ x: px, z: pz, hd, sc, small, lag: i * k.gap * (kind === 'elephant' ? 1 : .55) - (small ? k.gap * .45 : 0), side: small ? k.gap * .3 : rr(-.4, .4) * k.gap * (kind === 'elephant' ? .25 : 1), ph: R(), t: R() * 60, rt: k.rate * rr(.8, 1.2), act: Array.isArray(way) ? (small || i % 4 === 3 ? 'stand' : 'drink') : k.still[i % k.still.length] });
        C.form(i, FIG[small ? { elephant: 'calfElephant', zebra: 'calfZebra', cattle: 'calfCattle' }[kind] : kind](i)); const c = rr(.86, 1.12); C.tint(i, c, c * rr(.96, 1), c * rr(.92, 1)); } yield;
      const vo = voice(...k.call, () => it.center.clone()), clipOf = a => rows[a] || rows.stand || rows.alert;
      s.ticks.push((dt, t) => {
        G.forEach((p, i) => {
          if (way === 'walk') { const v = k.pace * p.sc ** .3, a = ((t * k.pace - p.lag) / round) % TAU, r = round + p.side, wob = 1 + .22 * sin(a * 2 + lie), X = sin(a) * r * wob * 1.25, Z = cos(a) * r * wob, a1 = a + .02, w1 = 1 + .22 * sin(a1 * 2 + lie), dx = sin(a1) * r * w1 * 1.25 - X, dz = cos(a1) * r * w1 - Z; p.hd = Math.atan2(dx, dz); p.x = X; p.z = Z; const go = hypot(dx, dz) / .02 / round * k.pace; p.ph += dt * go / len / p.sc; C.clip(i, clipOf('stand'), .05, p.t); C.clipB(i, rows.walk, 0, fr(p.ph), min(1, v)); }
          else { let v = 0; const q = (t + p.t) % 40; if (!Array.isArray(way) && q < 5 && !p.small) { v = smooth(0, 1, q) * smooth(5, 4, q); p.hd += (noise2(t * .1, i * 9) - .5) * dt * .5; if (hypot(p.x, p.z) > wide * 2) p.hd += angleDelta(p.hd, Math.atan2(-p.x, -p.z)) * min(1, dt); p.x += sin(p.hd) * v * dt * .8; p.z += cos(p.hd) * v * dt * .8; p.ph += dt * v * .8 / len / p.sc; } C.clip(i, clipOf(p.act), p.rt, p.ph + p.t); C.clipB(i, rows.walk, 0, fr(p.ph), v); }
          C.put(i, p.x, H(x + p.x, z + p.z) - .03, p.z, p.hd, p.sc); });
        it.special = way === 'walk' ? G.some(p => p.small) : Array.isArray(way); if (!it.who) { it.who = [C, 0]; aimed(s, it, C, 0, k.lift); it.center.set(x + C.M[12], C.M[13] + k.lift, z + C.M[14]); } vo(t, s); tell(it); }); };
  }

  // hippos: most of them lie in the water with their backs, eyes and ears out; now and then one opens its mouth
  function pod(x, z, n, title) {
    const s = site(x, z, 2600, null), it = item(s, 'hippo', 3, title ? { title } : {});
    s.build = function* () {
      const S = yield* species('hippo'), rows = S.rows, C = crowd(s, S, n, { moving: true }), G = [], level = H(x, z); it.count = n; it.visible = 1;
      for (let i = 0; i < n; i++) { const small = i % 6 === 5; let px, pz; for (let t = 0; t < 40; t++) { const a = R() * TAU, d = 2 + Math.sqrt(n) * 3.1 * Math.sqrt(R()); px = sin(a) * d * 1.4; pz = cos(a) * d; if (!G.some(q => hypot(q.x - px, q.z - pz) < 2.6)) break; } if (small) { const m = G[i - 1]; px = m.x + 1.3; pz = m.z + .4; }
        const sc = small ? rr(.42, .55) : rr(.88, 1.06); G.push({ x: px, z: pz, hd: rr(-1, 1) + (i % 3) * 2, sc, deep: (i % 3 === 0 ? .72 : i % 3 === 1 ? .98 : 1.08) * sc, t: R() * 50, rt: rr(.05, .08), act: i % 4 === 2 ? 'watch' : 'float', ph: R() }); C.form(i, { girth: rr(.96, 1.08), head: small ? 1.1 : 1, marks: R(), seed: R() }); const c = rr(.85, 1.15); C.tint(i, c, c, c); C.X[i * 2 + 1] = .85; } yield;
      const vo = voice('hippo', 13, 1, () => it.center.clone());
      s.ticks.push((dt, t) => { const big = floor(t / 9) % n, u = fr(t / 9); let open = false; G.forEach((p, i) => { const y = i === big && !(i % 6 === 5) ? smooth(0, .12, u) * smooth(1, .85, u) : 0; if (y > .6 && u > .3 && u < .65) open = true; C.clip(i, rows[p.act], p.rt, p.t); C.clipB(i, rows.yawn, 0, min(.999, u), y); p.hd += (noise2(t * .06, i * 5) - .5) * dt * .12; C.put(i, p.x, level - p.deep + .03 * sin(t * .7 + p.t) + y * .22, p.z, p.hd, p.sc); }); it.special = open; if (!it.who) { it.who = [C, 0]; aimed(s, it, C, 0, .9); it.center.set(x + C.M[12], level + .4, z + C.M[14]); } vo(t, s); tell(it); }); };
  }
  for (const kind of ['elephant', 'zebra', 'cattle']) for (const [at, n, way, title] of HERDS[kind] || []) herd(kind, at, n[L] ?? n, way, title);
  for (const [x, z, n, title] of HERDS.hippo || []) pod(x, z, n[L] ?? n, title);
}
