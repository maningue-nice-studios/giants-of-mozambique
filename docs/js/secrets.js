// The thing nobody will believe without a picture: one man in red. Only in a December flight.
import * as THREE from 'three';
import { SEASON } from './shared.js';
import { PLACE } from './place.js';
export async function create(ctx) {
  const { scene, terrain, flight, fx, sound, rng } = ctx, items = [], v = new THREE.Vector3(); if (SEASON.winter || !PLACE.santa) return { items, update() {} };
  const opts = { fx, rng, quality: ctx.quality }, base = (id, extra) => { const group = new THREE.Group(); scene.add(group); const it = { id, group, center: new THREE.Vector3(0, -900, 0), reach: 2600, size: 10, visible: 0, special: false, ...extra }; items.push(it); return it; };
  const grab = async (path, name) => { try { return (await import(path))[name]; } catch (e) { console.info('secret without', name, e.message); return null; } };
  // a point beside the line, d metres to the right of the aeroplane's path
  const beside = (s, d, out) => { flight.path(s, out); const h = flight.headingAt(s); out.x += Math.cos(h) * d; out.z -= Math.sin(h) * d; out.y = 0; return h; };

  // -- a man in red on a paddle board, just behind the breakers --
  { const it = base('santa', { size: 2.6, reach: 1600, visible: 1 }), at = PLACE.santa * 1000; let who = null, wait = false, a = 0, sing = 4, waved = false, again = 0, out = 0; const h0 = beside(at, 200, it.center), back = Array.from({ length: 5 }, () => it.center.clone()); let placed = false; it.points = () => who ? who.points() : back; it.facing = o => o.set(-Math.sin(h0 + a), 0, -Math.cos(h0 + a));
    const pond = PLACE.santaAt; const level = pond && terrain.heightAt(pond[0], pond[1]) + (pond[3] ?? .35); if (pond) it.center.set(pond[0], level, pond[1]);
    if (pond && pond[3] === undefined) { const w = new THREE.Mesh(new THREE.CircleGeometry(pond[2] + 12, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#2c4b4a', roughness: .12, metalness: 0 })); w.position.copy(it.center); w.receiveShadow = true; scene.add(w); }
    // santaAt is [x, z, metres of his round, height of the water over the ground if a landmark already draws the water]: a flight with no sea has a pond for him. He starts at its height, or on a high mountain he is out of reach and never comes
    it.update = (dt, t) => { if (pond) { if (!placed) { it.center.set(pond[0], level, pond[1]); for (const p of back) p.copy(it.center); placed = true; } } else if ((again -= dt) < 0 && (!placed || it.dist > 650)) { again = 1; beside(at, 60, v); if (!terrain.shoreAt(v.x, v.z)) return; let d = 60; for (; d < 420 && terrain.shoreAt(v.x, v.z) > -74; d += 4) beside(at, d, v); if (!placed || Math.abs(d - out) > 6) { out = d; it.center.copy(v); for (const p of back) p.copy(v); } placed = true; } if (!placed) return; if (!who) { if (wait || (window.game?.people && !window.game.people.kit.ready)) return; wait = true; grab('./scenery/people.js', 'buildSanta').then(f => { if (!f) return; who = f(opts); it.group.add(who.group); }); return; }
      a = Math.sin(t * .05) * .35; if (pond) { a = -h0 + t * .6 / pond[2]; it.center.x = pond[0] + Math.cos(t * .6 / pond[2]) * pond[2]; it.center.z = pond[1] - Math.sin(t * .6 / pond[2]) * pond[2]; } else { it.center.x -= Math.sin(h0 + a) * dt * .6; it.center.z -= Math.cos(h0 + a) * dt * .6; } it.group.position.set(it.center.x, (pond ? it.center.y : 0) + Math.sin(t * .8) * .12, it.center.z); it.group.rotation.set(Math.sin(t * .8 + 1) * .02, h0 + a + Math.PI, Math.sin(t * .63) * .03); who.update?.(dt, t, ctx.camera); if (it.dist < 520 && !waved) { waved = true; who.setAction?.('wave'); } else if (waved && it.dist > 900) { waved = false; who.setAction?.('paddle'); } if ((sing -= dt) < 0 && it.dist < 700) { sing = 26; sound('carol', it.center, .9); } }; }
  return { items, update() {} };
}
