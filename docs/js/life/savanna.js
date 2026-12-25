// The herds of the plains: elephants, zebras, cattle, waterbuck, buffalo and hippos, and the lions and crocodiles between them, placed by PLACE.herds along the line of flight. The places, crowds and movements are those of shore.js, the bodies those of savannamodels.js and gamemodels.js.
import { smooth, angleDelta, noise2 } from '../shared.js';
import { PLACE } from '../place.js';
import { both, has } from '../i18n.js';
import { species } from './savannamodels.js';
import './gamemodels.js';
import './miombomodels.js';
export { buildModel } from './shore.js'; // for the studio, with these animals too
const { sin, cos, PI, min, max, hypot, floor } = Math, TAU = PI * 2, fr = x => x - floor(x);

/* herds, in world metres: { elephant: [[[x, z], number, way, title], ...], zebra and cattle: the same, hippo: [[x, z, number, title], ...], waterbuck (one bull with horns to every nine) and buffalo: like the cattle,
   lion: [[[x, z], [lions, lionesses, cubs], title, spots], ...], spots: places of their own, on a roof: [[metres east, south, height, way they face], ...], crocodile: [[x, z, number, title], ...] on the bank }
   way: walk (one after the other, on their round), feed (spread over the grass), drink (in a row, heads to the water: way is [x, z] of the water) */
export function herds({ ctx, site, item, crowd, aimed, voice, terrain, L, rr, pick, R }) {
  const H = (x, z) => terrain.heightAt(x, z), HERDS = PLACE.herds, LV = PLACE.level || (() => 0), told = {}, tell = it => { if (!told[it.id] && it.dist < 900 && ctx.flight.warp < .2) { told[it.id] = 1; if (has('first.' + it.id)) ctx.say?.(both('first.' + it.id), { key: 'first.' + it.id }); } }; // her first words when a herd is close by
  const FIG = {
    elephant: k => ({ kind: 0, girth: rr(.94, 1.08), head: k === 0 ? 1.06 : rr(.96, 1.04), neck: 1, h: rr(.97, 1.03), l: rr(.97, 1.03), marks: R(), seed: R() }), calfElephant: () => ({ kind: 0, girth: .96, head: 1.08, neck: 1, h: .98, l: .92, marks: R(), seed: R() }),
    zebra: () => ({ kind: 0, girth: rr(1.02, 1.16), neck: rr(.98, 1.1), head: rr(.98, 1.06), h: rr(.95, 1), l: rr(.94, 1), marks: 0, seed: R() }), calfZebra: () => ({ kind: 4, girth: .84, neck: .86, head: 1.02, h: 1.1, l: .84, w: .88, marks: 0, seed: R() }),
    cattle: () => ({ kind: [0, 0, 1, 2, 3][R() * 5 | 0], girth: rr(.88, 1.1), neck: rr(.95, 1.05), head: rr(.96, 1.04), h: rr(.95, 1.04), l: rr(.95, 1.05), marks: R(), seed: R() }), calfCattle: () => ({ kind: 4, girth: .82, neck: .9, head: 1.14, h: 1.06, l: .86, marks: R(), seed: R() }) };
  for (const k of ['Waterbuck', 'Buffalo', 'Sable', 'Wildebeest', 'Wild_dog', 'Eland']) { FIG[k.toLowerCase()] = () => ({ kind: 0, girth: rr(.94, 1.08), neck: rr(.95, 1.06), head: rr(.97, 1.03), h: rr(.96, 1.03), l: rr(.96, 1.04), marks: R(), seed: R() }); FIG['calf' + k] = () => ({ kind: 4, girth: .84, neck: .9, head: 1.12, h: 1.05, l: .86, marks: R(), seed: R() }); } FIG.waterbuck_bull = FIG.waterbuck; FIG.sable_bull = FIG.sable; FIG.wild_dog = () => ({ kind: 0, girth: rr(.74, .82), neck: .78, head: rr(.92, .98), h: rr(1.16, 1.24), l: .94, marks: R(), seed: R() }); FIG.calfWild_dog = () => ({ kind: 0, girth: .8, neck: .8, head: 1.2, h: 1.1, l: .84, marks: R(), seed: R() });
  const K = { waterbuck: { size: 1.9, reach: 2800, scale: () => rr(.92, 1.02), calf: () => rr(.52, .7), one: 6, pace: .95, gap: 5.2, lift: 1, still: ['graze', 'graze2', 'graze', 'alert', 'graze2'], rate: .045 }, waterbuck_bull: { size: 1.9, reach: 2800, scale: () => rr(1.04, 1.1), calf: () => 1, one: 1e9, pace: .95, gap: 9, lift: 1.1, still: ['alert', 'graze', 'graze2'], rate: .04 }, sable: { size: 2.1, reach: 2800, scale: () => rr(.92, 1.0), calf: () => rr(.55, .7), one: 5, pace: .95, gap: 4.6, lift: 1, still: ['graze', 'graze2', 'alert', 'graze'], rate: .042 }, sable_bull: { size: 2.1, reach: 2800, scale: () => rr(1.04, 1.12), calf: () => 1, one: 1e9, pace: .95, gap: 8, lift: 1.1, still: ['alert', 'graze'], rate: .04 }, eland: { size: 2.7, reach: 3000, scale: () => rr(1.16, 1.3), calf: () => rr(.62, .8), one: 6, pace: .9, gap: 5.2, lift: 1.1, still: ['graze', 'graze2', 'alert', 'graze', 'graze2'], rate: .036 }, wildebeest: { size: 2.0, reach: 2800, scale: () => rr(.98, 1.08), calf: () => rr(.55, .68), one: 6, pace: .95, gap: 4, lift: 1, still: ['graze', 'graze2', 'graze', 'alert'], rate: .043 },
    wild_dog: { size: 1.1, reach: 2400, scale: () => rr(.72, .80), calf: () => rr(.42, .5), one: 5, pace: 1.5, gap: 2.3, lift: .5, still: ['lie', 'stand', 'sleep', 'lie', 'yawn'], rate: .06 }, buffalo: { size: 2.2, reach: 3000, scale: () => rr(1.14, 1.32), calf: () => rr(.7, .85), one: 6, pace: .9, gap: 4.2, lift: 1, call: ['cow', 12, .8], still: ['graze', 'graze2', 'stand', 'graze', 'graze2'], rate: .04 },
    elephant: { size: 3.4, reach: 3400, scale: () => rr(.92, 1.06), calf: () => rr(.42, .66), one: 4, pace: .95, gap: 6.4, lift: 1.5, call: ['elephant', 16, 1], still: ['feed', 'stand', 'feed', 'dust', 'feed'], rate: .055 }, zebra: { size: 2.1, reach: 2800, scale: () => rr(.90, .99), calf: () => .62, one: 7, pace: 1.0, gap: 3.4, lift: 1, call: ['zebra', 20, .8], still: ['graze', 'graze2', 'graze', 'alert', 'graze2', 'graze'], rate: .045 }, cattle: { size: 2.1, reach: 2800, scale: () => rr(.92, 1.08), calf: () => rr(.55, .68), one: 6, pace: .9, gap: 3.6, lift: .9, call: ['cow', 9, .9], still: ['graze', 'graze2', 'stand', 'graze', 'graze2'], rate: .04 } };

  function herd(kind, [x, z], n, way, title) {
    const k = K[kind], s = site(x, z, k.reach, null), it = item(s, kind.replace('_bull', ''), k.size, title ? { title } : {}), wide = Math.sqrt(n) * k.gap * .75;
    s.build = function* () {
      const S = yield* species(kind), rows = S.rows, C = crowd(s, S, n, { moving: true }), len = { elephant: 2.1, zebra: 1.5 }[kind] ?? ({ cattle: 1.1, buffalo: 1.1 }[kind] ?? 1.3), G = []; it.count = n; it.visible = 1;
      const water = Array.isArray(way) ? Math.atan2(way[0] - x, way[1] - z) : 0, round = max(46, n * k.gap / TAU * 1.35), lie = R() * TAU; // which way the round lies
      for (let i = 0; i < n; i++) { const small = i % k.one === k.one - 1 && i > 0, mum = small ? G[i - 1] : null, sc = small ? k.calf() : i === 0 && kind === 'elephant' ? 1.12 : k.scale(); let px, pz, hd;
        if (Array.isArray(way)) { const row = i % 2, a = (i - (n - 1) / 2) * k.gap * .62; px = cos(water) * a - sin(water) * (row * 3.5 + rr(0, 1.5)); pz = -sin(water) * a - cos(water) * (row * 3.5 + rr(0, 1.5)); hd = water + rr(-.25, .25); }
        else { for (let t = 0; t < 30; t++) { const a = R() * TAU, d = wide * Math.sqrt(R()) * 1.6; px = sin(a) * d * 1.5; pz = cos(a) * d; if (!G.some(q => hypot(q.x - px, q.z - pz) < k.gap * .8)) break; } hd = lie + rr(-1.1, 1.1); }
        if (mum && way !== 'walk') { hd = mum.hd + rr(-.3, .3); px = mum.x + cos(hd) * k.gap * .42; pz = mum.z - sin(hd) * k.gap * .42; }
        G.push({ x: px, z: pz, hd, sc, small, lag: i * k.gap * (kind === 'elephant' ? 1 : .55) - (small ? k.gap * .45 : 0), side: small ? k.gap * .3 : rr(-.4, .4) * k.gap * (kind === 'elephant' ? .25 : 1), ph: R(), t: R() * 60, rt: k.rate * rr(.8, 1.2), act: Array.isArray(way) ? (small || i % 4 === 3 ? 'stand' : 'drink') : k.still[i % k.still.length] });
        C.form(i, FIG[small ? 'calf' + kind[0].toUpperCase() + kind.slice(1) : kind](i)); const c = rr(.86, 1.12); C.tint(i, c, c * rr(.96, 1), c * rr(.92, 1)); } yield;
      const vo = k.call ? voice(...k.call, () => it.center.clone()) : () => {}, clipOf = a => rows[a] || rows.stand || rows.alert;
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

  // lions: in a loose heap, most of them asleep, one or two awake; now and then somebody yawns, and the cubs run round their mothers
  function pride(x, z, [males, females, cubs], title, spots) {
    const s = site(x, z, 3600, null);
    const its = {}; if (males) its.lion = item(s, 'lion', 1.9, title ? { title } : {}); if (females + cubs) its.lioness = item(s, 'lion', 1.9, title ? { title } : {}); // known from the start, like every other herd
    s.build = function* () {
      const base = H(x, z), place = [], free = (px, pz, d) => !place.some(q => hypot(q.x - px, q.z - pz) < d), at = (small, i) => { if (spots?.[place.length]) { const [px, pz, y, hd] = spots[place.length]; place.push({ x: px, z: pz, y: base + y, hd, up: true }); return place.at(-1); } let px, pz; for (let t = 0; t < 40; t++) { const a = R() * TAU, d = (spots ? 7.5 : small ? 2.6 : 3.2) + 1.5 * Math.sqrt(males + females + cubs) * Math.sqrt(R()); px = sin(a) * d * 1.25; pz = cos(a) * d; if (free(px, pz, small ? 1 : 2.3)) break; } place.push({ x: px, z: pz, y: H(x + px, z + pz), hd: rr(-1.4, 1.4) + (x % 3) }); return place.at(-1); };
      const make = function* (name, n, small0, acts) { const S = yield* species(name), C = crowd(s, S, n, { moving: true }), it = its[name], G = []; it.count = males + females + cubs; it.visible = 1;
        for (let i = 0; i < n; i++) { const small = i >= small0, p = at(small, i), sc = small ? rr(.40, .5) : name === 'lion' ? rr(1.12, 1.2) : rr(.96, 1.04); G.push({ ...p, i, small, sc, x0: p.x, z0: p.z, act: small ? (i % 3 ? 'lie' : 'stand') : acts[i % acts.length], rt: rr(.05, .075), t: R() * 9, ph: R() }); C.form(i, { girth: small ? .92 : rr(.96, 1.08), head: small ? 1.24 : 1, neck: small ? .92 : 1, h: small ? .95 : 1, marks: R(), seed: R() }); const c = rr(.9, 1.1); C.tint(i, c, c * rr(.97, 1), c * rr(.93, 1)); } yield;
        s.ticks.push((dt, t) => { let good = false; for (const p of G) { let run = 0; if (p.small && !p.up) { const q = (t + (p.i % 3) * 1.3) % 26, m = place.find((o, k) => k >= males && !o.up) || p; run = smooth(0, .8, q) * smooth(11, 10, q); if (run > .01) { const w = t * .85 + p.i * .9, tx = m.x + sin(w) * (3 + p.i % 2), tz = m.z + cos(w) * (3 + p.i % 2), dx = tx - p.x, dz = tz - p.z, d = hypot(dx, dz), v = min(2.6, d * 3) * run; if (d > .05) { p.x += dx / d * min(d, v * dt); p.z += dz / d * min(d, v * dt); p.hd += angleDelta(p.hd, Math.atan2(dx, dz)) * min(1, dt * 7); } p.ph += dt * v / 1.25 / p.sc; p.y = H(x + p.x, z + p.z); good = true; } }
          const a = S.rows[p.act], u = fr(t * p.rt + p.t); if (p.act === 'yawn' && u > .28 && u < .70) good = true; C.clip(p.i, a, p.rt, p.t); C.clipB(p.i, S.rows.walk, 0, fr(p.ph), min(1, run)); C.put(p.i, p.x, p.y - .015, p.z, p.hd, p.sc); }
          it.special = good; if (!it.who) { it.who = [C, 0]; aimed(s, it, C, 0, .45); it.center.set(x + C.M[12], C.M[13] + .45, z + C.M[14]); } tell(it); }); };
      if (males) yield* make('lion', males, 99, ['yawn', 'lie', 'sleep']); if (females + cubs) yield* make('lioness', females + cubs, females, ['lie', 'yawn', 'sleep', 'sleep', 'stand', 'lie']); };
  }
  // crocodiles: side by side on the bank, some with the mouth open
  function bask(x, z, n, title) {
    const s = site(x, z, 2400, null), it = item(s, 'crocodile', 3, title ? { title } : {});
    s.build = function* () { const S = yield* species('crocodile'); for (let k = 0; k < 600 && Math.abs(terrain.shoreAt(x, z)) > 900; k++) yield; const C = crowd(s, S, n, {}), acts = ['gape', 'rest', 'rest2']; it.count = n; it.visible = 1; const e = 25, sh = (a, b) => terrain.shoreAt(a, b);
      const lot = Array.from({ length: n }, (_, i) => ({ al: (i - (n - 1) / 2) * 2.6 + rr(-.8, .8), up: rr(2.5, 6), hd: rr(-.7, .7) + (i % 4 === 3 ? PI : 0), sc: rr(.75, 1.25) }));
      const lay = () => { let bx = x, bz = z, best = 1e9; for (let a = 0; a < 48; a++) for (let r = 0; r < 90; r += 4) { const px = x + r * sin(a * TAU / 48), pz = z + r * cos(a * TAU / 48), d = Math.abs(sh(px, pz) - 5) * 4 + r * .3 + (H(px, pz) > LV(px, pz) + .02 ? 0 : 60); if (d < best) { best = d; bx = px; bz = pz; } } // the nearest dry mud by the water
        const gx = sh(bx + e, bz) - sh(bx - e, bz), gz = sh(bx, bz + e) - sh(bx, bz - e), l = hypot(gx, gz) || 1, dx = gx / l, dz = gz / l, water = Math.atan2(-dx, -dz);
        lot.forEach((c, i) => { let px = bx - x - dz * c.al, pz = bz - z + dx * c.al; for (let k = 0; k < 12; k++) { const q = sh(x + px, z + pz) - c.up - (PLACE.bars ? 7 : 0); if (Math.abs(q) < .4) break; px -= dx * q * .8; pz -= dz * q * .8; } C.put(i, px, max(H(x + px, z + pz), LV(x + px, z + pz) + .02) - .02, pz, water + c.hd, c.sc); }); it.center.set(x + C.M[12], C.M[13] + .3, z + C.M[14]); };
      for (let i = 0; i < n; i++) { C.form(i, { girth: rr(.9, 1.15), marks: R(), seed: R() }); const c = rr(.8, 1.15); C.tint(i, c, c, c); C.clip(i, S.rows[acts[i % 3]], .03, R()); C.X[i * 2 + 1] = i % 3 ? 0 : .6; } lay(); yield;
      it.who = [C, 0]; it.special = true; aimed(s, it, C, 0, .3); let next = 0; s.ticks.push((dt, t) => { if (s.d > 420 && s.d < 1600 && t > next) { next = t + 3; lay(); } tell(it); }); }; // the exact line of the water is known only from nearby: until then they move with it
  }
  for (const kind of ['elephant', 'zebra', 'cattle', 'waterbuck', 'buffalo', 'sable', 'wildebeest', 'wild_dog', 'eland']) for (const [at, n, way, title] of HERDS[kind] || []) { const m = n[L] ?? n; herd(kind, at, m, way, title); if ((kind === 'waterbuck' || kind === 'sable') && way !== 'walk') herd(kind + '_bull', at, max(1, m / 9 | 0), 'feed', title); }
  for (const [[x, z], n, title, spots] of HERDS.lion || []) pride(x, z, n, title, spots);
  for (const [x, z, n, title] of HERDS.crocodile || []) bask(x, z, n[L] ?? n, title);
  for (const [x, z, n, title] of HERDS.hippo || []) pod(x, z, n[L] ?? n, title);
}
