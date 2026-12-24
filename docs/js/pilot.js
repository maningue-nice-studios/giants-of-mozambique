// The pilot, who flies the aeroplane and knows the coast. Every fact she gives is from research/places.json or research/wildlife.json.
import { angleDelta } from './shared.js';
import { byId, LISTED } from './subjects.js';
// name shown on the map and in the sky; at: where the pin goes (world metres; without it, the line itself); one or two passes: [kilometre of the flight, what she says or null]
export const PLACES = [
  { name: 'Inhambane Airport', at: [-4745, 2644], pass: [[.3, null], [105.2, 'There is the runway. Fifteen hundred metres of it. We could land three times on that.']] },
  { name: 'The palm country', pass: [[7.6, 'Coconut palms as far as you can see. People here use everything: the nut, the leaves for the roof, the trunk for the house.']] },
  { name: 'The southern beaches', pass: [[15.2, 'And there is the Indian Ocean. Keep your eyes on the green water behind the waves. If you see something big and dark with white spots, that is your whale shark.']] },
  { name: 'Tofinho', at: [9995, 1736], pass: [[18.2, 'Tofinho point. The swell wraps round those rocks, so the surfers are always up before us.'], [47.7, 'Tofinho again, from the outside. On the hill there is a monument to people who died for the freedom of Mozambique.']] },
  { name: 'Tofo', at: [9409, 284], pass: [[20.1, 'Tofo. The boats are going out to the reefs. There are manta rays down there. The scientists know more than a thousand of them, one by one, by the spots on their bellies.'], [45.6, 'Tofo from the sea side. Look how small the village is, and how long the beach.']] },
  { name: 'The long beach', pass: [[23.2, 'Eight kilometres of sand, and hardly a footprint. Loggerhead turtles still come out of the sea here at night to lay their eggs.']] },
  { name: 'Barra lighthouse', at: [8575, -6345], pass: [[26.6, 'The Barra light, on its hill. When you see that, you are at the corner of the coast.'], [38.6, 'Goodbye to the Barra light. Now we go out over the deep side of the reefs. Watch the blue water.']] },
  { name: 'Barra beach', pass: [[28.8, 'Barra beach. Sea on your side, mangroves on mine, and palms in between.']] },
  { name: 'The sandbanks', pass: [[31, 'Look at those colours. The bay empties and fills through here twice a day, and it draws the sand new every time.']] },
  { name: 'Praia da Rocha', pass: [[54.6, 'Praia da Rocha. The mantas like the reef out here. Pale sand in between, so look for shadows.']] },
  { name: 'Guinjata', pass: [[64, 'This is as far south as we go. I will turn her round over Guinjata, and we go home over the land.']] },
  { name: 'The dunes', pass: [[70, 'Sit back for a minute. Dunes and bush and small farms. The bay comes next.']] },
  { name: 'Inhambane Bay', pass: [[87.4, 'Inhambane Bay. Warm, flat and full of sea grass. If you see a pink line on the water, that is not the sunset. Those are flamingos.']] },
  { name: 'Ilha dos Porcos', at: [-2600, -6420], pass: [[94, 'Ilha dos Porcos. It means pig island. People live there, and the only road is a boat.']] },
  { name: 'Inhambane', at: [-7685, 1590], pass: [[101.4, 'Inhambane. Traders came here in dhows a thousand years ago. Vasco da Gama called it the land of good people. He was right about that.']] },
];
// What lies on her side, for when the photographer's own window has nothing but water: [kilometre, line]
const HERS = [
  [12.2, 'Cashew trees on my side, the round dark ones. You will be eating them tonight.'],
  [22, 'There is a lagoon on my side, behind the dunes. The whole strip between the bay and the sea is only a few kilometres wide.'],
  [35.5, 'Nothing on my side but water. If you keep going you come to Madagascar.'],
  [42, 'My side is open sea. You take the coast, and I will watch for spouts.'],
  [51, 'Only swell on my side. It has come a long way to get here.'],
  [59, 'Still blue on my side. Out here the whale sharks come up to feed and get warm.'],
  [90.5, 'My side is all mud and birds. When the tide is out, half the town is out there looking for crabs and clams.'],
  [97.5, 'See the poles in the water, over on my side? Fish traps. The tide does the work.'],
];
const CLOCK = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven'];
export function createPilot({ flight, ui, cockpit, items, game }) {
  const spots = []; for (const { name, at, pass } of PLACES) pass.forEach(([km, line], leg) => { const s = km * 1000, p = flight.path(s); spots.push({ name, x: at ? at[0] : p.x, z: at ? at[1] : p.z, line, s, d: 0, leg: s < flight.TURN ? 0 : 1 }); }); spots.sort((a, b) => a.s - b.s);
  const hers = HERS.map(([km, line]) => ({ line, s: km * 1000 }));
  const dull = () => !items.some(it => byId[it.id] && it.dist < 1500 && (it.visible ?? 1) > .2 && where(it.center).h > 0 && where(it.center).h < 6); // nothing in the photographer's own window
  let mySide = 0, queue = [], busy = 0, quiet = 0, last = 0, place = ''; const called = new Map(), heard = game.heard;
  const say = (text, { urgent = false, key, hold } = {}) => { if (key) { if (heard[key]) return; heard[key] = 1; } if (hold) text = { text, hold }; if (urgent) { queue = [text]; busy = Math.min(busy, .25); } else if (queue.length < 2) queue.push(text); };
  function talk(q) { const text = q.text || q, sec = q.hold || 2.4 + text.length * .052; busy = sec + .9; quiet = 0; ui.say(text, sec); cockpit?.speak?.(sec); }
  const where = c => { const dx = c.x - flight.pos.x, dz = c.z - flight.pos.z, a = -angleDelta(flight.heading, Math.atan2(-dx, -dz)), h = Math.round(((a + Math.PI * 2) % (Math.PI * 2)) / (Math.PI / 6)) % 12; return { h, d: Math.hypot(dx, dz) }; };
  const COLD = { whale_shark: 'Whale shark! See the spots?', manta_ray: 'Manta! That black diamond, just under the water.', green_turtle: 'A turtle, coming up for air.', loggerhead_turtle: 'Turtle. A loggerhead, with the big head.', leatherback_turtle: 'That is a very big turtle. A leatherback! I hardly ever see those.', bottlenose_dolphin: 'Dolphins!', humpback_dolphin: 'Small group of dolphins, right in the breakers. Those are the shy ones.', smalleye_stingray: 'A stingray as wide as a car, over the pale sand.', humpback_whale: 'Whale! A humpback.', beach_horse: 'Horses on the beach.', vervet_monkey: 'Little grey monkeys, in the grass behind the beach.', greater_flamingo: 'Flamingos in the shallows.', pink_backed_pelican: 'Pelicans! At our height.', crab_plover: 'Black and white birds on the mud. Crab plovers.', lesser_crested_tern: 'Terns diving! That means fish.', surfer: 'Surfers.', beach_morning: 'People on the beach. They always wave.', dive_boat: 'Dive boat, on the way to the reef.', dhow: 'A dhow, with her sail up.', passing_boat: 'A fishing boat.' };
  function lookout() { // calls what is close, not yet in the notebook, and in sight
    let best = null, bw = 0; for (const it of items) { const s = byId[it.id]; if (!s || !COLD[it.id] || (it.visible ?? 1) < .2 || !(it.dist < 1500)) continue; const n = called.get(it) || -1e9; if (game.time - n < 240) continue; const p = game.photos[it.id], w = (p ? .25 : 1) * (it.special ? 1.6 : 1) * (.5 + s.level * .3) * (1 - it.dist / 1800); if (w > bw && !(p && p.stars > 3)) { bw = w; best = it; } }
    if (!best || bw < .12) return; const k = where(best.center); if (k.h === 6) return; called.set(best, game.time); for (const o of items) if (o.id === best.id && o.center.distanceTo(best.center) < 2500) called.set(o, game.time); const m = Math.max(100, Math.round(k.d / 100) * 100); talk(`${best.call || COLD[best.id]} ${CLOCK[k.h][0].toUpperCase() + CLOCK[k.h].slice(1)} o'clock, ${m >= 1000 ? 'about a kilometre' : m + ' metres'}.${k.h > 6 && k.h < 12 ? mySide++ % 3 ? ' My side.' : ' My side. Shoot past me, or let me circle and you have it in your own window.' : ''}`); game.spotted = best;
  }
  return {
    say, spots, where, get place() { return place; },
    hint() { const left = LISTED.filter(s => !game.photos[s.id]); if (!left.length) return talk('The notebook is full. Now we fly for pleasure.'); const s = left.map(s => { const near = items.filter(i => i.id === s.id).map(i => { const n = flight.nearest(i.center.x, i.center.z, flight.s, flight.LEN); return n.d < 3500 ? n.s - flight.s : 1e9; }); return [s, Math.min(1e9, ...near)]; }).sort((a, b) => a[1] - b[1])[0]; talk(s[1] < 1e8 ? `Still missing: ${s[0].name.replace(/^The /, 'the ')}. Try ${s[0].where}. ${s[1] < 3000 ? 'We are nearly there.' : `About ${Math.round(s[1] / 1000)} kilometres from here.`}` : s[0].kind === 'places' ? `We have passed ${s[0].name.replace(/^The /, 'the ')} for today. There is always another flight.` : `That was the last chance today for this one: ${s[0].name}. There is always another flight.`); },
    update(dt) {
      busy -= dt; quiet += dt; const s = flight.s; let near = null; for (const p of spots) if (Math.abs(p.s - s) < 1600 && (!near || Math.abs(p.s - s) < Math.abs(near.s - s))) near = p; if (near && near.name !== place) { place = near.name; if (flight.airborne) ui.place(place); } else if (!near) { let b = null; for (const p of spots) if (p.leg === (flight.outward ? 0 : 1) && (!b || Math.abs(p.s - s) < Math.abs(b.s - s))) b = p; if (b && Math.abs(b.s - s) > 4000 && b.name !== place) place = b.name; }
      for (const p of spots) if (p.line && s > p.s - (1300 + flight.speed * 3) && last <= p.s - (1300 + flight.speed * 3) && s - last < 5000) say(p.line, { key: p.leg + p.name }); last = s;
      if (busy > 0) return; if (queue.length) return talk(queue.shift()); if (game.mode === 'fly' && quiet > 3.5 && flight.airborne) lookout();
      if (busy <= 0 && game.mode === 'fly' && quiet > 5 && flight.airborne && !flight.orbit) for (const h of hers) if (s > h.s - 1200 && s < h.s + 2600 && !heard[h.line.slice(0, 24)] && dull()) { heard[h.line.slice(0, 24)] = 1; return talk(h.line); }
    },
    jumped() { last = flight.s; queue = []; busy = 0; ui.hush(); game.spotted = null; }, reset() { called.clear(); queue = []; busy = 0; last = flight.s; },
  };
}
