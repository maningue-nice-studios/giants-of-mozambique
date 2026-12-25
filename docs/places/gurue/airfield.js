// The grass strip of Gurúè, where OpenStreetMap has it: eight hundred metres, south of the town. The parked aeroplanes, the small house and the cars are invented.
import { field, along } from '../../js/scenery/landmarks/field.js';
const A = [-225, 7485], B = [-972, 7147], T = along(A, B);
export const AIRFIELD = field({
  at: [-600, 7316], r: 620, far: 4200, runways: [{ a: A, b: B, w: 30, sand: '#7f9450' }], taxiW: 9, taxi: [[[-290, 7455], [-306, 7420], [-330, 7404]]], aprons: [],
  houses: [[-352, 7376, 12, 7, T, { roof: '#8a4a34', h: 3, wall: '#e8dfc8' }]], planes: [['cessna', -330, 7402, T + .3], ['low', -366, 7398, T + .2]], cars: [-388, 7366, T, 4], socks: [[-420, 7432]], trees: [[-340, 7330, 60, 9], [-760, 7300, 90, 10, 'bush'], [-900, 7080, 80, 10, 'bush']],
});
export const RUNWAY = AIRFIELD.runway;
