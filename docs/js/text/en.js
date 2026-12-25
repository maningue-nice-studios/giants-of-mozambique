// Every word that all flights share, in English. The same keys, in the same order, are in pt.js. Words of one flight: places/<name>/en.js.
// Some lines are functions: they put a name or a number in its place.
const CLOCK = ['Twelve', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven'];
const low = s => s.replace(/^The /, 'the ');
export default {
  game: 'Giants of Mozambique', brand: ['Giants', 'of Mozambique'],
  lang: 'Language', other: 'Em português', // the words of the button and of a tapped caption, for someone who reads this language
  flights: {
    where: 'Where shall we fly today?',
    provinces: { cabo: 'Cabo Delgado', nampula: 'Nampula', sofala: 'Sofala', inhambane: 'Inhambane', gaza: 'Gaza', maputo: 'Maputo' },
    vilankulo: { name: 'Vilankulo', sub: 'Bazaruto and the bay, late morning, low tide', lead: 'Turquoise water, white sandbanks and an open window. Somewhere in the sea grass there are dugongs. Find them.' },
    tofo: { name: 'Tofo', sub: 'Inhambane, the reefs and the bay, late afternoon', lead: 'An open window, a long lens, and the sea off Tofo in the late afternoon sun. Find the whale shark.' },
    inhaca: { name: 'Maputo to Inhaca', sub: 'The city, the bridge, the elephants, and a landing on the island, early morning', lead: 'Up before the traffic. Over the bridge and the plains, and out to an island where we land. Find the elephants.' },
    bilene: { name: 'Bilene', sub: 'The lagoon, the Limpopo and the turtle beach, sunrise', lead: 'The sun is barely up, and somebody walked on the beach in the night. Read the tracks, detective. Find the leatherback turtle.' },
    pomene: { name: 'Massinga to Pomene', sub: 'Morrungulo, the reefs, the mangroves and the old hotel, towards noon', lead: 'Palm trees, reefs, a hotel with no guests, and a day without shadows. Look into the water and find the manta ray.' },
    inharrime: { name: 'Inharrime lagoons', sub: 'Quissico, Poelela and Závora in the late afternoon', lead: 'Lagoons in every green, a lighthouse, and an orchestra by the water. Listen, and find the timbila.' },
    chidenguele: { name: 'Xai-Xai to Chidenguele', sub: 'The lakes, the white dunes and up the Limpopo in the morning', lead: 'A string of lakes, a reef full of pools and a brown river with somebody big in it. Find the hippos.' },
    macaneta: { name: 'Macaneta to Calanga', sub: 'The Incomati, the lakes and dunes of Calanga, afternoon', lead: 'A brown river, green lakes with white dunes in them, and a beach that forgets to end. In the mouth of the river, find the pelicans.' },
    pemba: { name: 'Wimbe to Murrébuè', sub: 'The bay of Pemba and the lagoon behind the reef, early morning', lead: 'Round one of the great bays of Africa, past baobabs and lighthouses, to a lagoon full of kites. Catch one in the air.' },
    nacala: { name: 'Nacala to Ilha de Moçambique', sub: 'The deep bay, turquoise water and the old capital, afternoon', lead: 'Along the reef, past the bays of Crusse, over the open sea and round the island that gave the country its name. Find the old fort on the point.' },
    chocas: { name: 'Chocas Mar', sub: 'Conducia, the Cabaceiras and Mossuril, morning, low tide', lead: 'White beaches, green channels in the mangroves, a church from 1579. In the middle of the morning the dhows come home. Be there.' },
    ouro: { name: 'Ponta do Ouro to Santa Maria', sub: 'The park, three lakes and the dolphin coast, morning', lead: 'A black lake, a brown one and a green one, elephants on the shore, and a sea where everybody has a baby this month. Find the dolphins.' },
  },
  fail: { card: 'The graphics card dropped us. Your notebook is safe. Reload to fly on.', webgl: 'This game needs WebGL 2. Turn on hardware acceleration in your browser, or try another browser.', load: 'Something went wrong while loading. Reload the page to try again.' },
  load: { oil: 'Checking the oil', map: 'Unfolding the map', wind: 'Waiting for the wind to drop', offline: 'No connection. Waiting for it to come back', slow: 'A slow line today. Still loading',
    steps: ['Listening for whales', 'Watching the sea grass', 'Saddling the horses', 'Listening for terns', 'Lighting the lighthouse', 'Raking the palm leaves', 'Hoisting the sails', 'Packing the cashews'] },
  ui: {
    code: 'PT', backcode: 'EN', swap: 'Mudar para português', // on the language button: what it changes to
    title: 'Title', takeoff: 'Take off', flyon: 'Fly on', notebook: 'Notebook', ask: 'Ask', circle: 'Circle here', camera: 'Camera', shoot: 'Take the picture', stars: n => `${n} of 5 stars`,
    tap: 'Tap to read this in Portuguese', pilot: 'Tia Celeste', frames: n => `${n} frame${n === 1 ? '' : 's'}`,
    keys: { mouse: 'Mouse', wheel: 'Wheel', click: 'Click', space: 'Space', look: 'Look around', raise: 'Raise the camera', fly: 'Hold to fly on', circle: 'Circle here', ask: 'Ask Tia Celeste', notebook: 'Notebook', lang: 'Her last words in Portuguese', zoom: 'Zoom', shoot: 'Take the picture, hold for a burst', steady: 'Hold steady', lower: 'Lower the camera' },
    yours: 'Your photograph', secret: 'A secret', isnew: 'New in the notebook', learn: 'In Portuguese',
    tabs: { sheet: 'Notebook', map: 'Map', roll: 'Camera roll', set: 'Settings', about: 'Credits' }, close: 'Close', closebook: 'Close the notebook', save: 'Save picture', saveit: 'Save', remove: 'Delete', open: n => `Open ${n || 'picture'}`,
    of: (a, b) => `${a} of ${b}`, best: s => `Best shot: ${s[0].toLowerCase() + s.slice(1)}`, winter: 'Here from June to October. Fly in August to look for it: Settings, Season', points: (n, clock, place) => `${n} points, taken at ${clock}${place ? ' near ' + low(place) : ''}.`,
    others: n => `From the flight over ${n}`,
    pickplace: 'Choose a place to fly there straight away.', nomap: 'The map unfolds once we are flying.', again: n => `${n}. Tap once more to fly there.`, flyto: n => 'Fly to ' + low(n), first: 'First pass', here: 'Fly here', second: 'Second pass',
    roll: 'The last sixty frames, kept in this browser only.', nofilm: 'No film exposed yet. Raise the camera and press the button.', coast: 'The coast', taken: (clock, place, mm) => `Taken at ${clock}${place ? ' near ' + low(place) : ''}, ${mm} mm.`,
    quality: 'Picture quality', q: { auto: 'Automatic', low: 'Light', medium: 'Medium', high: 'Full' }, qhelp: 'Automatic picks a level and eases off if the device struggles. A change takes effect after a reload.',
    sound: 'Sound', on: 'On', off: 'Off', season: 'Season', december: 'December', august: 'August', shelp: 'Humpback whales come past Tofo from June to October. In August you can look for them. The game loads again, and your notebook stays.',
    flight: 'Flight', fhelp: 'The game loads again over the other coast. Every flight keeps its own notebook.',
    pace: 'Pace', p: { easy: 'Unhurried', normal: 'Normal', quick: 'Quick' }, phelp: 'How fast the empty stretches of coast go by. She always slows down when there is something to see.',
    looking: 'Looking around', slowly: 'Slow', normal: 'Normal', fast: 'Fast', shake: 'Hand shake', natural: 'Natural', steadier: 'Steadier',
    newflight: n => 'New flight from ' + low(n), wipe: 'Start a fresh notebook', sure: 'Really erase the notebooks of all flights and the camera roll?',
    contact: 'Contact sheet of your best photographs', sheet: (loop, day, a, b) => `${loop}, ${day}. ${a} of ${b} in the notebook.`,
    verdict: ['The coast will still be here tomorrow.', 'Not bad for one tank of fuel.', 'I have flown professionals who brought home less.', 'That is a book, not a notebook.', 'You have the whole coast.'],
    down: 'Down and safe', sum: (stars, frames) => `${stars} star${stars === 1 ? '' : 's'} from ${frames} frame${frames === 1 ? '' : 's'}.`, flyagain: 'Fly again', savesheet: 'Save the contact sheet',
  },
  kinds: { ocean: 'In the water', shore: 'On the shore', birds: 'On the wing', places: 'Places', people: 'People', secret: 'Nobody will believe you' },
  team: { manager: 'Manager of the Team', designer: 'Game Designer Lead', tester: 'Test Lead' },
  // links are written [words](name of the link); the addresses are in ui.js
  about: {
    team: 'The team', studio: 'Maningue Nice Studios', built: 'What it is built on',
    p: ['Built on [Cape of Good Shots](cape) by karischoonbee, the same flight along the south coast of Africa: the aeroplane, the light, the sea and the way of playing come from there. That game is based on [Mabamba](mabamba), a photo safari by canoe by soldierinwhite, where the renderer, the light and the judging of pictures began. This game grew out of [Giants of Tofo](tofo), its first flight. All of them are free software under the GNU General Public License, version 3. [Source code and licence](code)',
      'Made with Claude Code. Drawn with three.js (MIT). Ground, plants and rocks: scans by Poly Haven (CC0); the coconut palm was modelled for this game. Lettering: Big Shoulders Display and Instrument Sans (SIL OFL).',
      'Aeroplane, air, sea and most birds are real recordings, trimmed and filtered by karischoonbee for Cape of Good Shots. Aeroplane and air: USC Cinema / Sunset Editorial collection (CC0). Sea: radio aporee contributors and Joseph Sardin (public domain, CC0). Animals and birds under Creative Commons BY 4.0 (creativecommons.org/licenses/by/4.0): David Watts, Richard Littauer, Beaulah, Kate McAlpine, Nicolas Olejnik, A.R. Gregory / The British Library Board, Andreas De Beer, Jacobus Retief, Genghis Attenborough. Others CC0. Every recording, with its maker and licence, is in [the list of recordings](sound). Dugongs, dolphins, monkeys, crab plovers, pelicans and everything else are drawn by the game itself.'],
    coast: 'The real coast', c: ['Satellite pictures: contains modified Copernicus Sentinel data 2026. Heights: produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018, provided under COPERNICUS by the European Union and ESA; all rights reserved. The organisations in charge of the Copernicus programme do not incur any liability for any use of the Copernicus WorldDEM-30.',
      'Coastline, buildings and roads: © [OpenStreetMap contributors](osm) and the Overture Maps Foundation, ODbL, with building footprints by Microsoft ([Global ML Building Footprints](ms), ODbL) and Google.'],
  },
  name: {
    whale_shark: 'Whale shark', manta_ray: 'Manta ray', green_turtle: 'Green turtle', loggerhead_turtle: 'Loggerhead turtle', leatherback_turtle: 'Leatherback turtle', bottlenose_dolphin: 'Bottlenose dolphin', humpback_dolphin: 'Humpback dolphin', smalleye_stingray: 'Smalleye stingray', humpback_whale: 'Humpback whale', dugong: 'Dugong',
    elephant: 'Elephants', zebra: 'Plains zebras', hippo: 'Hippos', cattle: 'Cattle', beach_horse: 'Beach horses', vervet_monkey: 'Vervet monkey', greater_flamingo: 'Greater flamingo', pink_backed_pelican: 'Pink-backed pelican', crab_plover: 'Crab plover', lesser_crested_tern: 'Lesser crested tern', greater_crested_tern: 'Greater crested tern',
    surfer: 'Surfers', kite_surfer: 'Kite-surfers', beach_morning: 'Morning on the beach', dive_boat: 'Dive boat', dhow: 'Dhow', passing_boat: 'Fishing boat', santa: 'Father Christmas, off duty',
  },
  special: { // the moment worth waiting for
    whale_shark: 'Its back out of the water', manta_ray: 'Leaping clear', green_turtle: 'Coming up for air', loggerhead_turtle: 'Coming up for air', leatherback_turtle: 'Coming up for air', bottlenose_dolphin: 'Leaping clear', humpback_dolphin: 'Surfing a wave', smalleye_stingray: 'Gliding over the sand', humpback_whale: 'Breaching', dugong: 'Its nose out of the water, breathing',
    elephant: 'With the little ones on the move, or drinking', zebra: 'With a foal on the move', hippo: 'One with its mouth wide open', cattle: 'A calf keeping up with its mother', beach_horse: 'Running through the shallows', vervet_monkey: 'The young ones playing chase', greater_flamingo: 'Taking to the air', pink_backed_pelican: 'Soaring in formation', crab_plover: 'The flock in flight', lesser_crested_tern: 'Plunge diving', greater_crested_tern: 'Plunge diving', surfer: 'Riding a wave', dhow: 'Two sails together',
  },
  cold: { // what she calls out when she sees one: the clock and the distance follow
    whale_shark: 'Whale shark! See the spots?', manta_ray: 'Manta! That black diamond, just under the water.', green_turtle: 'A turtle, coming up for air.', loggerhead_turtle: 'Turtle. A loggerhead, with the big head.', leatherback_turtle: 'That is a very big turtle. A leatherback! I hardly ever see those.', bottlenose_dolphin: 'Dolphins!', humpback_dolphin: 'Small group of dolphins, close in. Those are the shy ones.', smalleye_stingray: 'A stingray as wide as a car, over the pale sand.', humpback_whale: 'Whale! A humpback.', dugong: 'Dugong! That brown shape in the sea grass.',
    elephant: 'Elephants! Look how small the little ones are.', zebra: 'Zebras. The ones who dressed up.', hippo: 'Hippos in the water. Look for the ears.', cattle: 'Cattle on the green. Mind your washing.', beach_horse: 'Horses on the beach.', vervet_monkey: 'Little grey monkeys, in the grass behind the beach.', greater_flamingo: 'Flamingos in the shallows.', pink_backed_pelican: 'Pelicans! At our height.', crab_plover: 'Black and white birds on the mud. Crab plovers.', lesser_crested_tern: 'Terns diving! That means fish.', greater_crested_tern: 'Terns diving! That means fish.', surfer: 'Surfers.', kite_surfer: 'Kites over the water!', beach_morning: 'People on the beach. They always wave.', dive_boat: 'Dive boat, on the way to the reef.', dhow: 'A dhow, with her sail up.', passing_boat: 'A fishing boat.',
  },
  calls: { gulls: 'A fishing boat, with the gulls behind it.' },
  titles: { whale_sharks: 'Whale sharks together' },
  secret: { santa: 'It is the twenty-fourth. Even he gets some time off.' },
  say: {
    hello: 'Belts on, window open. You see to the pictures and I will see to the flying.', back: 'Where were we? Ah yes.',
    lookout: (call, h, m, mine) => `${call} ${CLOCK[h]} o’clock, ${m >= 1000 ? 'about a kilometre' : m + ' metres'}.${mine === 1 ? ' My side.' : mine === 2 ? ' My side. Shoot past me, or let me circle and you have it in your own window.' : ''}`,
    full: 'The notebook is full. Now we fly for pleasure.', missing: (name, where, km) => `Still missing: ${low(name)}. Try ${where}. ${km ? `About ${km} kilometres from here.` : 'We are nearly there.'}`, passed: n => `We have passed ${low(n)} for today. There is always another flight.`, last: n => `That was the last chance today for this one: ${low(n)}. There is always another flight.`,
    first: 'First one in the book. That is how it starts.', all: 'That is all of them. Every single one. I have never had anyone do that.',
    five: ['Maningue nice!', 'Maningue nice! That one I would hang on my wall.', 'Now that one belongs in a frame. Maningue nice!', 'And all that through an open window. Maningue nice!'],
    circle: { mine: 'My side. I will bring her round so that you have it in your own window.', 0: 'Going round. Take your time.', 1: 'Round we go.', 2: 'One circle, on the house.', high: 'Not here. There is high ground in the way.', turning: 'We are already in a turn.', landing: 'Not now, we are coming in to land.', ground: 'Let me get her off the ground first.' },
    across: 'I will lean back, shoot past me. Or ask me to circle, and it comes round to your own window.', net: 'The coast is slow to unfold today. I will hold her back a little.',
  },
  note: { // what is said about a picture; up to three of them make a line
    fifth: s => 'For the fifth star: ' + s, wait: s => s[0].toLowerCase() + s.slice(1), sea: 'some sea or sky in the picture', front: 'the light on its front, from the other side or on the way back', side: 'its good side', lower: 'a lower angle, from further off', air: 'a little air round it', tighter: 'a tighter frame', whole: 'all of it in the frame, and nothing in the way', lit: 'the light on it', towards: 'it coming towards you, close and sharp',
    tight: 'Very tight, zoom out a little', zoom: 'Zoom in, or ask her to circle', cut: 'Cut off at the edge', blur: 'A little blurred, hold still', focus: 'Not in focus yet, wait for the green frame', way: 'Something in the way', away: 'Facing away', against: 'Against the light', golden: 'Golden light', clear: 'The sun right down into the water', crowd: 'A whole crowd of them', fills: 'Fills the frame', good: 'Good size', sharp: 'Pin sharp', composed: 'Well composed',
    extra: 'Not one for the notebook', far: n => `${n}, too small to count. Zoom in or wait until we are closer`, hidden: 'Something is in the way', roll: 'A picture for the camera roll',
  },
};
