// The flight that was chosen: where it lies, its light, and what lives and stands where. Written per flight in places/<name>/place.js; its words are in en.js and pt.js beside it.
import { ID } from './which.js';
export const PLACE = { id: ID, ...(await import(`../places/${ID}/place.js`)).default };
// The people who made this game, as the credits show them. First names or nicknames and roles, nothing else: change them here and nowhere else.
export const TEAM = [
  ['Natu', 'manager'],
  ['Vivianne', 'designer'],
  ['Carlos', 'tester'],
];
