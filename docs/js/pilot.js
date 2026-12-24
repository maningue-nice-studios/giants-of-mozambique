// The pilot, who flies the aeroplane and knows the coast. What she says is in the language files: place.*, hers, first.*, cold.*, say.*;
// every fact in it is from research/tofo-places.json or research/tofo-wildlife.json. Lines travel as { en, pt }, so that a caption can be read in the other language with one tap.
import { angleDelta } from './shared.js';
import { byId, LISTED } from './subjects.js';
import { PLACE } from './place.js';
import { both, has, nameOf, pick } from './i18n.js';
export function createPilot({ flight, ui, cockpit, items, game }) {
  const spots = []; for (const { id, at, pass } of PLACE.places) pass.forEach((km, i) => { const s = Math.abs(km) * 1000, p = flight.path(s), said = pass.slice(0, i).filter(k => k > 0).length; spots.push({ id, name: both('place.' + id + '.name'), x: at ? at[0] : p.x, z: at ? at[1] : p.z, line: km > 0 ? both('place.' + id + '.say.' + said) : null, s, d: 0, leg: s < flight.TURN ? 0 : 1 }); }); spots.sort((a, b) => a.s - b.s);
  const hers = PLACE.hers.map((km, i) => ({ key: 'hers' + i, line: both('hers.' + i), s: km * 1000 }));
  const dull = () => !items.some(it => byId[it.id] && it.dist < 1500 && (it.visible ?? 1) > .2 && where(it.center).h > 0 && where(it.center).h < 6); // nothing in the photographer's own window
  let mySide = 0, queue = [], busy = 0, quiet = 0, last = 0, place = '', here = ''; const called = new Map(), heard = game.heard;
  const say = (text, { urgent = false, key, hold } = {}) => { if (key) { if (heard[key]) return; heard[key] = 1; } if (hold) text = { text, hold }; if (urgent) { queue = [text]; busy = Math.min(busy, .25); } else if (queue.length < 2) queue.push(text); };
  function talk(q) { const text = q.text || q, sec = q.hold || 2.4 + pick(text).length * .052; busy = sec + .9; quiet = 0; ui.say(text, sec); cockpit?.speak?.(sec); }
  const where = c => { const dx = c.x - flight.pos.x, dz = c.z - flight.pos.z, a = -angleDelta(flight.heading, Math.atan2(-dx, -dz)), h = Math.round(((a + Math.PI * 2) % (Math.PI * 2)) / (Math.PI / 6)) % 12; return { h, d: Math.hypot(dx, dz) }; };
  function lookout() { // calls what is close, not yet in the notebook, and in sight
    let best = null, bw = 0; for (const it of items) { const s = byId[it.id]; if (!s || !has('cold.' + it.id) || (it.visible ?? 1) < .2 || !(it.dist < 1500)) continue; const n = called.get(it) || -1e9; if (game.time - n < 240) continue; const p = game.photos[it.id], w = (p ? .25 : 1) * (it.special ? 1.6 : 1) * (.5 + s.level * .3) * (1 - it.dist / 1800); if (w > bw && !(p && p.stars > 3)) { bw = w; best = it; } }
    if (!best || bw < .12) return; const k = where(best.center); if (k.h === 6) return; called.set(best, game.time); for (const o of items) if (o.id === best.id && o.center.distanceTo(best.center) < 2500) called.set(o, game.time); const m = Math.max(100, Math.round(k.d / 100) * 100); talk(both('say.lookout', best.call ? both('calls.' + best.call) : both('cold.' + best.id), k.h, m, k.h > 6 && k.h < 12 ? mySide++ % 3 ? 1 : 2 : 0)); game.spotted = best;
  }
  return {
    say, spots, where, get place() { return place; },
    hint() { const left = LISTED.filter(s => !game.photos[s.id]); if (!left.length) return talk(both('say.full')); const s = left.map(s => { const near = items.filter(i => i.id === s.id).map(i => { const n = flight.nearest(i.center.x, i.center.z, flight.s, flight.LEN); return n.d < 3500 ? n.s - flight.s : 1e9; }); return [s, Math.min(1e9, ...near)]; }).sort((a, b) => a[1] - b[1])[0]; talk(s[1] < 1e8 ? both('say.missing', nameOf(s[0]), both('where.' + s[0].id), s[1] < 3000 ? 0 : Math.round(s[1] / 1000)) : both(s[0].kind === 'places' ? 'say.passed' : 'say.last', nameOf(s[0]))); },
    update(dt) {
      busy -= dt; quiet += dt; const s = flight.s; let near = null; for (const p of spots) if (Math.abs(p.s - s) < 1600 && (!near || Math.abs(p.s - s) < Math.abs(near.s - s))) near = p; if (near && near.id !== here) { here = near.id; place = near.name; if (flight.airborne) ui.place(place); } else if (!near) { let b = null; for (const p of spots) if (p.leg === (flight.outward ? 0 : 1) && (!b || Math.abs(p.s - s) < Math.abs(b.s - s))) b = p; if (b && Math.abs(b.s - s) > 4000 && b.id !== here) { here = b.id; place = b.name; } }
      for (const p of spots) if (p.line && s > p.s - (1300 + flight.speed * 3) && last <= p.s - (1300 + flight.speed * 3) && s - last < 5000) say(p.line, { key: p.leg + p.id }); last = s;
      if (busy > 0) return; if (queue.length) return talk(queue.shift()); if (game.mode === 'fly' && quiet > 3.5 && flight.airborne) lookout();
      if (busy <= 0 && game.mode === 'fly' && quiet > 5 && flight.airborne && !flight.orbit) for (const h of hers) if (s > h.s - 1200 && s < h.s + 2600 && !heard[h.key] && dull()) { heard[h.key] = 1; return talk(h.line); }
    },
    jumped() { last = flight.s; queue = []; busy = 0; ui.hush(); game.spotted = null; }, reset() { called.clear(); queue = []; busy = 0; last = flight.s; },
  };
}
