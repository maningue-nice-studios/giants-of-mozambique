// The airport of Pemba: we take off towards the north and come back from the south. Runway: OurAirports. The apron and the house of the passengers lie where the satellite sees them; which aeroplanes stand there is invented.
import { field, along } from '../../js/scenery/landmarks/field.js';
const T = along([5672, 7743], [5086, 6036]);
export const AIRFIELD = field({
  at: [5380, 6890], r: 1100, far: 5200, runways: [{ a: [5672, 7743], b: [5086, 6036], w: 45, marks: true }],
  taxi: [[[5330, 6715], [5420, 6700], [5500, 6655]], [[5128, 6176], [5310, 6118]]], aprons: [[[5505, 6420], [5545, 6680], 80]],
  halls: [{ at: [5618, 6560], w: 78, d: 28, h: 8, ry: T, roof: 'flat', wall: '#e6dfd0' }], tower: [5628, 6660, 16], fence: null, houses: [[5608, 6470, 26, 14, T, { roof: '#9aa0a0', h: 5 }]],
  planes: [['jet', 5530, 6530, -1.2], ['twin', 5518, 6455, -1.3], ['cessna', 5545, 6630, -1.4], ['cessna', 5535, 6655, -1.2]], cars: [5675, 6590, T, 18], socks: [[5230, 6200], [5560, 7600]], trees: [[5450, 6900, 320, 24, 'bush'], [5000, 6500, 300, 40, 'bush']],
});
export const RUNWAY = AIRFIELD.runway;
