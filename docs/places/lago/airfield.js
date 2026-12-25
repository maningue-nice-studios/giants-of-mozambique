// The strip of Metangula, on the western tip of the peninsula: a thousand metres of red earth between the town and the lake, as the satellite shows it. The aeroplanes, the small house and the cars are invented.
import { field, along } from '../../js/scenery/landmarks/field.js';
const A = [-84, 33226], B = [-289, 32270], T = along(A, B);
export const AIRFIELD = field({
  at: [-190, 32760], r: 760, far: 4400, runways: [{ a: A, b: B, w: 22, sand: '#b98a5e' }], taxiW: 9, taxi: [[[-142, 32940], [-118, 32950], [-96, 32944]]], aprons: [],
  houses: [[-66, 32930, 13, 7, T, { roof: '#8d8f8c', h: 3.2, wall: '#e6dfcf' }]], planes: [['cessna', -104, 32966, T + 1.7]], cars: [-62, 32958, T, 4], socks: [[-160, 33060]], trees: [[-40, 32900, 30, 6], [-300, 32600, 70, 9, 'bush']],
});
export const RUNWAY = AIRFIELD.runway;
