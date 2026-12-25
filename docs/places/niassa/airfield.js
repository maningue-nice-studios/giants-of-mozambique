// The strip of Mecula, where OpenStreetMap has it: eight hundred metres of earth on the east side of the town, under the mountain. The aeroplanes, the small house and the cars are invented.
import { field, along } from '../../js/scenery/landmarks/field.js';
const A = [-1549, -13340], B = [-2065, -12747], T = along(A, B);
export const AIRFIELD = field({
  at: [-1807, -13044], r: 620, far: 4200, runways: [{ a: A, b: B, w: 26, sand: '#a9713f' }], taxiW: 9, taxi: [[[-1705, -13140], [-1735, -13166], [-1760, -13182]]], aprons: [],
  houses: [[-1800, -13212, 11, 7, T, { roof: '#9b9d9a', h: 3, wall: '#e6dcc6' }]], planes: [['cessna', -1758, -13190, T + 1.2]], cars: [-1830, -13188, T, 4], socks: [[-1850, -13150]], trees: [[-1900, -13260, 80, 9], [-1640, -12980, 90, 10, 'bush'], [-2080, -12990, 90, 10, 'bush']],
});
export const RUNWAY = AIRFIELD.runway;
