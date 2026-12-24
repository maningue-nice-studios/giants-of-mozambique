// What a turtle leaves on the beach by night: the way up from the sea, the nest she covered, and the way back. And, at first light, one of them still on her way.
// PLACE.tracks: [{ km, right, kind, late }]: kilometre along the flight, metres to the right of it, whose tracks, and whether she is still there. The pictures are heights, lit by the real sun, as all marks in the sand (people_props.js).
import * as THREE from 'three';
import { clamp, damp, lerp, smooth, noise2, rng, quality } from '../shared.js';
import { sandPicture, sandSheet } from '../scenery/people_props.js';
const { sin, cos, PI, atan2, hypot, floor, max, min } = Math, ROWS = 32, START = -21, W = 18, D = 32, NEST = [0, 4.5]; // the sheet: metres along the beach, metres inland; the nest: from the middle and from its upper edge

// Leatherback: about two metres wide, both front flippers pull at the same time, and the tail draws a line down the middle. Loggerhead: about a metre, flippers in turn, no line.
const KIND = { leatherback_turtle: { wide: 2.0, step: .62, both: true }, loggerhead_turtle: { wide: 1.0, step: .42, both: false } };
const line = side => { const P = []; for (let i = 0; i <= 90; i++) { const u = i / 90, z = lerp(D, NEST[1] + 1, u); P.push([side * (5.6 * Math.pow(1 - u, .75) + .9 * sin(u * 7 + side) * (1 - u)) + .4 * sin(u * 13 + side * 2) * (1 - u), z]); } return P; }; // from the water up to the nest
const LEGS = { up: line(-1), down: line(1) };
function at(P, z) { let i = 0; while (i < P.length - 2 && P[i + 1][1] > z) i++; const a = P[i], b = P[i + 1], k = clamp((a[1] - z) / (a[1] - b[1])); return [lerp(a[0], b[0], k), atan2(a[0] - b[0], a[1] - b[1])]; } // across, and the way down to the sea
function crawl(P, K, r, k, groove, g) { // k: pixels to a metre
  const X = (x, z) => [(x + W / 2) * k, z * k]; let run = 0; const n = P.length, w = K.wide / 2;
  for (let i = 1; i < n; i++) { const a = P[i - 1], b = P[i], d = hypot(b[0] - a[0], b[1] - a[1]), tx = (b[0] - a[0]) / d, tz = (b[1] - a[1]) / d, nx = -tz, nz = tx; const Q = (s, o) => X(lerp(a[0], b[0], s) + nx * o, lerp(a[1], b[1], s) + nz * o);
    if (i % 3 === 0 && i > 2) { const c = P[i - 3]; groove(g, q => { q.beginPath(); q.moveTo(...X(c[0], c[1])); q.lineTo(...X(b[0], b[1])); q.stroke(); }, K.both ? .08 * k : .15 * k); } // where the belly slid, or the line of the tail
    const from = run; run += d; for (let m = Math.ceil(from / K.step); m * K.step < run; m++) for (const s of [-1, 1]) { if (!K.both && (m & 1) === (s > 0 ? 1 : 0)) continue; const f = (m * K.step - from) / d, j = () => (r() - .5) * .07; // one pull of a front flipper: a curve from beside the body outwards and back
      groove(g, q => { q.beginPath(); q.moveTo(...Q(f, s * w * (.34 + j()))); const c = [Q(f + (.26 + j()) / d, s * w * (.70 + j())), Q(f - (.10 + j()) / d, s * w * (1 + j()))]; q.quadraticCurveTo(...c[0], ...c[1]); q.stroke(); }, (K.both ? .11 : .10) * k); } }
}
function pit(K, r, k, groove, g) { // sand thrown about in all directions, a hollow where she lay
  const R = K.both ? 2.4 : 1.5, c = [(NEST[0] + W / 2) * k, NEST[1] * k]; groove(g, q => { q.beginPath(); q.ellipse(c[0], c[1], R * .55 * k, R * .42 * k, .3, 0, 7); q.fill(); }, .1 * k);
  for (let i = 0; i < 46; i++) { const a = r() * 2 * PI, e = R * (.35 + .75 * r()), l = .25 + .5 * r(), b = a + (r() - .5); groove(g, q => { q.beginPath(); q.moveTo(c[0] + cos(a) * e * k, c[1] + sin(a) * e * .85 * k); q.lineTo(c[0] + (cos(a) * e + cos(b) * l) * k, c[1] + (sin(a) * e * .85 + sin(b) * l) * k); q.stroke(); }, (.08 + .12 * r()) * k); }
}
const PICTURES = {}; function picture(kind, leg) { const name = kind + leg; if (PICTURES[name]) return PICTURES[name]; const K = KIND[kind], P = LEGS[leg], r = rng(leg === 'up' ? 5 : 8);
  const t = sandPicture(W, D, (g, k, groove) => { crawl(P, K, r, k, groove, g); if (leg === 'up') pit(K, r, k, groove, g); }, [432, 576, 720][quality.level]), g = t.image.getContext('2d'), k = t.image.width / W;
  g.globalCompositeOperation = 'multiply'; g.filter = `blur(${.12 * k}px)`; g.strokeStyle = g.fillStyle = '#7c7c7c'; g.lineCap = g.lineJoin = 'round'; g.lineWidth = K.wide * .95 * k; g.beginPath(); P.forEach(([x, z], i) => g[i ? 'lineTo' : 'moveTo']((x + W / 2) * k, z * k)); g.stroke(); // turned sand is darker: that is what the eye finds first from far
  if (leg === 'up') { g.beginPath(); g.ellipse((NEST[0] + W / 2) * k, NEST[1] * k, (K.both ? 2.6 : 1.7) * k, (K.both ? 2.1 : 1.4) * k, .3, 0, 7); g.fill(); } return PICTURES[name] = t; }

export function tracks({ ctx, list, place, item, School, R }) {
  const { terrain, camera } = ctx, items = [], ST = [32, 16, 8][quality.level], ST2 = [16, 8, 8][quality.level];
  const cell = (x, z, st) => { const h = terrain.heightAt, a = floor(x / st), b = floor(z / st), u = x / st - a, v = z / st - b, h1 = h((a + 1) * st, b * st), h2 = h(a * st, (b + 1) * st); if (u + v < 1) { const h0 = h(a * st, b * st); return h0 + (h1 - h0) * u + (h2 - h0) * v; } const h3 = h((a + 1) * st, (b + 1) * st); return h3 + (h2 - h3) * (1 - u) + (h1 - h3) * (1 - v); }, ground = (x, z) => max(cell(x, z, ST), cell(x, z, ST2)); // as it is drawn: flat triangles, see people.js
  for (const s of list) {
    const p = place(s), kind = s.kind, q = { x: 0, z: 0, s: 0, c: 1 }, W3 = (x, z) => [q.x + x * q.c + z * q.s, q.z - x * q.s + z * q.c]; let set = false; // local +z: down the beach to the sea; the sheet lies between -D and 0
    const settle = () => { let { x, z } = p, gx = 0, gz = 0; for (let i = 0; i < 12; i++) { const d = terrain.shoreAt(x, z); gx = terrain.shoreAt(x + 24, z) - terrain.shoreAt(x - 24, z); gz = terrain.shoreAt(x, z + 24) - terrain.shoreAt(x, z - 24); const l = hypot(gx, gz); if (Math.abs(d) === 1000 || l < .5) return false; gx /= l; gz /= l; x -= gx * clamp(d - 4, -60, 60) * .8; z -= gz * clamp(d - 4, -60, 60) * .8; } q.x = x; q.z = z; q.s = -gx; q.c = -gz; return set = true; };
    const lazy = it => { const go = it.update; it.update = (dt, t, env) => { if (!set && !settle()) return; go(dt, t, env); }; items.push(it); return it; };
    let down = null, she = null; const w = (o, x, z, up = .3) => { const [a, b] = W3(x, z); return o.set(a, ground(a, b) + up, b); };
    // the fine heights may come later than the tracks: then they are laid down again
    const sheets = [], SEAT = [[0, -D + NEST[1]], [-4.5, -12], [4.5, -12], [-5.4, -3], [5.4, -3], [0, -D / 2]], sum = () => SEAT.reduce((a, [x, z]) => a + ground(...W3(x, z)), 0), seat = () => { level = sum(); SEAT.forEach(([x, z], i) => w(it.pts[i] ??= new THREE.Vector3(), x, z)); it.center.copy(it.pts[5]); }; let level = 0, look = 0;
    const it = lazy(item(ctx, 'turtle_tracks', p.x, p.z, { reach: 2600, size: 20, need: s.late ? [kind] : [], title: 'tracks_' + kind, count: 1, facing: o => o.set(q.s, 0, q.c),
      build() { it.group.position.set(q.x, 0, q.z); const turn = atan2(q.s, q.c), H = (x, z) => ground(...W3(x, z - D / 2)); for (const leg of ['up', 'down']) { const m = sandSheet(W, D, picture(kind, leg), H, 2.6, ROWS); m.position.set(-q.s * D / 2, 0, -q.c * D / 2); m.rotation.y = turn; it.group.add(m); sheets.push(m); if (leg === 'down' && s.late) down = m; } seat(); },
      swim(dt) { if ((look -= dt) < 0) { look = .7; if (sum() !== level) for (const m of sheets) { const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, ground(...W3(p.getX(i), p.getZ(i) - D / 2)) + .015); p.needsUpdate = true; } seat(); } it.special = !!she && she.z < -6; } }));
    if (!s.late) continue;
    // she goes back to the sea: a few pulls, a rest, a few pulls
    let S, yaw = 0, z = START; she = { z }; const L = 2.0, me = lazy(item(ctx, kind, p.x, p.z, { reach: 2200, size: L, need: [kind], count: 1, title: 'late_' + kind, facing: o => o.set(sin(yaw), 0, cos(yaw)), ph: 0, go: 0,
      build() { me.group.position.set(q.x, 0, q.z); S = new School(kind, me.group, 1, { near: 1, shadows: false }); S.hi.castShadow = true; }, wake() { z = START; },
      swim(dt, t) { const work = smooth(.42, .55, noise2(t * .13, 7.7)) * smooth(-2, -5, z); me.go = damp(me.go, work, 2, dt); me.ph += dt * 2 * PI * .42 * me.go; const pull = max(0, sin(me.ph)); z = min(-2, z + dt * me.go * .42 * pull); she.z = z; const [x, way] = at(LEGS.down, z + D), [a, b] = W3(x, z), g = ground(a, b), [a1, b1] = W3(x + sin(way), z + cos(way)), slope = atan2(ground(a1, b1) - g, 1); yaw = atan2(q.s, q.c) + way;
        S.begin(); S.put(a - q.x, g + .27 + .05 * pull * me.go, b - q.z, yaw, slope + .06 * pull * me.go, .03 * sin(me.ph * .5) * me.go, 1, me.ph, .05 + .16 * me.go, 0, 1.12); S.end(); if (down) down.geometry.setDrawRange(0, max(0, floor((z + D) / D * ROWS)) * 16 * 6);
        const sx = sin(yaw), sz = cos(yaw); [[.9, 0, .1], [-.9, 0, 0], [.2, .7, 0], [.2, -.7, 0], [0, 0, .3]].forEach(([f, l, u], i) => me.pts[i].set(a + sx * f + sz * l, g + .3 + u, b + sz * f - sx * l)); me.center.set(a, g + .3, b); me.special = me.go > .3; } }));
  }
  return items;
}
