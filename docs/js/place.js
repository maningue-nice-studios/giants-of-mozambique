// Everything that names the place, in one file, so that a second place can be added beside this one.
import { SEASON } from './shared.js';
export const PLACE = {
  title: ['Giants', 'of Tofo'], name: 'Giants of Tofo', file: 'giants-of-tofo',
  lead: 'An open window, a long lens, and the sea off Tofo in the late afternoon sun. Find the whale shark.',
  pilot: 'Tia Celeste', home: 'Inhambane Airport', loop: 'Inhambane, Tofo, Barra and the bay',
  day: SEASON.winter ? 'a morning in August' : '24 December',
  loading: ['Listening for whales', 'Waking the whale sharks', 'Counting monkeys', 'Listening for terns', 'Lighting the lighthouse', 'Raking the palm leaves', 'Waxing the surfboards', 'Packing the cashews'],
};
// The people who made this game, as the credits show them. First names or nicknames and roles, nothing else: change them here and nowhere else.
export const TEAM = [
  ['Natu', 'Manager of the Team'],
  ['Vivianne', 'Game Designer Lead'],
  ['Carlos', 'Test Lead'],
];
