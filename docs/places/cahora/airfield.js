// The airfield of Songo: nine hundred and sixty metres of tar on the plateau, laid when the dam was built, as OpenStreetMap and the satellite show it. The parked aeroplanes, the small house and the cars are invented.
import { field, along } from '../../js/scenery/landmarks/field.js';
const A = [7850, 1440], B = [7330, 80], T = along(A, B);
export const AIRFIELD = field({
  at: [7650, 950], r: 1100, far: 4600, runways: [{ a: [7850, 1440], b: [7500, 525], w: 24, tar: '#6a665e', marks: false }], taxiW: 10, taxi: [[[7806, 1336], [7776, 1346], [7744, 1352]]], aprons: [[[7750, 1320], [7726, 1382], 40]],
  houses: [[7704, 1362, 16, 8, T, { roof: '#8d8f8c', h: 3.4, wall: '#e6dfcf' }]], planes: [['cessna', 7742, 1336, T + 1.6], ['low', 7734, 1366, T + 1.4]], cars: [7690, 1384, T, 5], socks: [[7800, 1180]], trees: [[7660, 1420, 60, 10], [7560, 1000, 90, 10, 'bush'], [7760, 900, 90, 10, 'bush']],
});
export const RUNWAY = AIRFIELD.runway;
