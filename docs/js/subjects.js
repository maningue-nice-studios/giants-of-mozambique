// Everything the notebook hopes for. kind: ocean | shore | birds | places | people | secret (secrets are only listed once found) | extra (never listed).
// size: metres that count for framing. level: 1 easy .. 4 rare. where: the stretch of coast, for hints. special: the moment worth waiting for.
// winter: only there from June to October, so it is only asked for in a winter flight. Sources: research/wildlife.json.
import { SEASON } from './shared.js';
export const SUBJECTS = [
  { id: 'whale_shark', kind: 'ocean', name: 'Whale shark', size: 7, level: 1, where: 'just behind the waves south of Tofinho, and all along the coast', special: 'Its back out of the water' },
  { id: 'manta_ray', kind: 'ocean', name: 'Manta ray', size: 4.5, level: 2, where: 'off Tofinho, Barra and Praia da Rocha', special: 'Leaping clear' },
  { id: 'green_turtle', kind: 'ocean', name: 'Green turtle', size: 1.4, level: 2, where: 'the bay in front of Tofo', special: 'Coming up for air' },
  { id: 'loggerhead_turtle', kind: 'ocean', name: 'Loggerhead turtle', size: 1.3, level: 3, where: 'off the long beach between Tofo and Barra', special: 'Coming up for air' },
  { id: 'leatherback_turtle', kind: 'ocean', name: 'Leatherback turtle', size: 2, level: 4, where: 'far down the coast, past Praia da Rocha', special: 'Coming up for air' },
  { id: 'bottlenose_dolphin', kind: 'ocean', name: 'Bottlenose dolphin', size: 2.6, level: 1, where: 'behind the waves off Tofo beach', special: 'Leaping clear' },
  { id: 'humpback_dolphin', kind: 'ocean', name: 'Humpback dolphin', size: 2.5, level: 3, where: 'in the breakers north of Tofo', special: 'Surfing a wave' },
  { id: 'smalleye_stingray', kind: 'ocean', name: 'Smalleye stingray', size: 2.4, level: 4, where: 'pale sand near Praia da Rocha', special: 'Gliding over the sand' },
  { id: 'humpback_whale', kind: 'ocean', name: 'Humpback whale', size: 13, level: 2, where: 'out at sea, all along the coast', special: 'Breaching', winter: true },
  { id: 'beach_horse', kind: 'shore', name: 'Beach horses', size: 2.3, level: 2, where: 'the water\'s edge north of Tofo, and Barra beach', special: 'Running through the shallows' },
  { id: 'vervet_monkey', kind: 'shore', name: 'Vervet monkey', size: .65, level: 3, where: 'the grass between the dunes and Tofo beach', special: 'The young ones playing chase' },
  { id: 'greater_flamingo', kind: 'birds', name: 'Greater flamingo', size: 1.5, level: 2, where: 'the shallows of Inhambane Bay', special: 'Taking to the air' },
  { id: 'pink_backed_pelican', kind: 'birds', name: 'Pink-backed pelican', size: 2.4, level: 2, where: 'over the quiet water behind Barra', special: 'Soaring in formation' },
  { id: 'crab_plover', kind: 'birds', name: 'Crab plover', size: .77, level: 4, where: 'the mudflats behind Barra and round the islands', special: 'The flock in flight' },
  { id: 'lesser_crested_tern', kind: 'birds', name: 'Lesser crested tern', size: 1, level: 2, where: 'wherever little fish come up to the surface', special: 'Plunge diving' },
  { id: 'tofo_beach', kind: 'places', name: 'Tofo beach', size: 260, level: 1, where: 'the bay between Tofinho point and the long beach' },
  { id: 'barra_light', kind: 'places', name: 'Barra lighthouse', size: 24, level: 1, where: 'the corner of the coast, north of Tofo' },
  { id: 'barra_banks', kind: 'places', name: 'The sandbanks of Barra', size: 700, level: 1, where: 'the very end of Barra beach' },
  { id: 'pig_island', kind: 'places', name: 'Ilha dos Porcos', size: 900, level: 1, where: 'the middle of Inhambane Bay' },
  { id: 'inhambane_pier', kind: 'places', name: 'The old pier of Inhambane', size: 120, level: 2, where: 'the waterfront of Inhambane town' },
  { id: 'surfer', kind: 'people', name: 'Dawn patrol surfers', size: 2.2, level: 2, where: 'Tofinho point', special: 'Riding a wave' },
  { id: 'beach_morning', kind: 'people', name: 'Morning on the beach', size: 12, level: 1, where: 'Tofo beach and Barra beach' },
  { id: 'dive_boat', kind: 'people', name: 'Dive boat', size: 8, level: 1, where: 'off Tofo, on the way to the reefs' },
  { id: 'dhow', kind: 'people', name: 'Dhow', size: 11, level: 1, where: 'Inhambane Bay', special: 'Two sails together' },
  { id: 'passing_boat', kind: 'extra', name: 'Fishing boat', size: 7, level: 1, where: 'off the beaches' }, // good pictures, but not what the notebook asks for
  ...(SEASON.winter ? [] : [{ id: 'santa', kind: 'secret', name: 'Father Christmas, off duty', size: 3, level: 3 }]),
];
export const byId = Object.fromEntries(SUBJECTS.map(s => [s.id, s]));
export const LISTED = SUBJECTS.filter(s => s.kind !== 'secret' && s.kind !== 'extra' && (!s.winter || SEASON.winter));
