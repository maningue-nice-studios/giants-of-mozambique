// The aircraft that stand about on the aprons. The airfields themselves are in places/<name>/.
import * as P from './planes.js';
import * as Mo from './models.js';
const lib = {}, geo = { cessna: () => Mo.cessna(), low: () => Mo.cessna(true), bi: () => Mo.biplane(), cub: () => P.cub(), cubc: () => P.cub(1), sling: () => P.sling(), slingc: () => P.sling(1), twin: P.twin, glider: P.glider, heli: P.heli, hulk: P.hulk, jet: P.jet };
export const planeGeo = Object.fromEntries(Object.keys(geo).map(k => [k, () => lib[k] ||= geo[k]()]));
