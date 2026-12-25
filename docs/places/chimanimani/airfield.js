// The strip among the round, watered fields east of Dombe, where OpenStreetMap has it: a farm strip, fourteen hundred metres of grass and earth. The aeroplanes, the small house and the cars are invented.
import { field, along } from '../../js/scenery/landmarks/field.js';
const A = [24143, 15134], B = [22855, 15802], T = along(A, B);
export const AIRFIELD = field({
  at: [23499, 15468], r: 900, far: 4400, runways: [{ a: A, b: B, w: 30, sand: '#a58a5c' }], taxiW: 9, taxi: [[[23900, 15260], [23878, 15218], [23862, 15190]]], aprons: [],
  houses: [[23800, 15172, 12, 7, T, { roof: '#8f5a42', h: 3, wall: '#e6dcc6' }], [23772, 15196, 7, 6, T, { roof: '#9b9d9a', h: 3, wall: '#d9d0bb' }]], planes: [['cessna', 23858, 15180, T + 1.2]], cars: [23822, 15190, T, 4], socks: [[23700, 15300]], trees: [[23760, 15120, 80, 9], [24000, 15060, 90, 10, 'bush'], [23200, 15480, 90, 10, 'bush']],
});
export const RUNWAY = AIRFIELD.runway;
