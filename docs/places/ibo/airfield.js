// The airstrip of Ibo: grass and sand on the plain behind the old town, where the satellite sees it. We take off towards the north and come back from there. The hut, the windsock and the parked aeroplane are invented.
import { field } from '../../js/scenery/landmarks/field.js';
export const AIRFIELD = field({
  at: [2220, -187], r: 480, far: 3600, runways: [{ a: [2230, 197], b: [2211, -571], w: 20, sand: '#b3a07c' }], taxiW: 7, taxi: [[[2222, -120], [2196, -122], [2178, -124]]], aprons: [],
  houses: [[2160, -150, 9, 6, 1.57, { roof: '#9aa0a0', h: 2.9, wall: '#e6e1d3' }]], planes: [['cessna', 2180, -112, 1.4]], cars: [2158, -176, 1.57, 1], socks: [[2196, -60]], trees: [[2130, -240, 90, 14], [2300, -60, 70, 16, 'bush'], [2290, -420, 80, 12]],
});
export const RUNWAY = AIRFIELD.runway;
