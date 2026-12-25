// The flight that was chosen: where it lies, its light, and what lives and stands where. Written per flight in places/<name>/place.js; its words are in en.js and pt.js beside it.
import { ID } from './which.js';
export const PLACE = { id: ID, ...(await import(`../places/${ID}/place.js`)).default };
if (!PLACE.morning && PLACE.hours[0] > 12) PLACE.hours = PLACE.hours.map((h, i) => i < 2 ? 23.26 - h : h); // an afternoon written as on a clock: the light runs backwards through the hours of the morning, with the sun in the west, see render/palette.js
// The people who made this game, as the credits show them. First names or nicknames and roles, nothing else: change them here and nowhere else.
export const TEAM = [
  ['Natu', 'manager'],
  ['Vivianne', 'designer'],
  ['Carlos', 'tester'],
];
