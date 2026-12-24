// Everything the notebook of this flight hopes for, from places/<name>/place.js. kind: ocean | shore | birds | places | people | secret (secrets are only listed once found) | extra (never listed).
// Names, hints and the moment worth waiting for are words: name.*, where.*, special.* in the language files.
import { SEASON } from './shared.js';
import { PLACE } from './place.js';
import { has } from './i18n.js';
export const SUBJECTS = PLACE.subjects.map(([id, kind, size, level, when]) => ({ id, kind, size, level, winter: when === 'winter', special: has('special.' + id) }));
export const byId = Object.fromEntries(SUBJECTS.map(s => [s.id, s]));
export const LISTED = SUBJECTS.filter(s => s.kind !== 'secret' && s.kind !== 'extra' && (!s.winter || SEASON.winter));
