// The strip of Chitengo: a kilometre of mown grass that runs up to the camp, as the satellite sees it. OurAirports knows it too. The windsocks, the parked aeroplanes and the cars are invented.
import { field, along } from '../../js/scenery/landmarks/field.js';
const T = along([-9500, 6950], [-8700, 6180]);
export const AIRFIELD = field({
  at: [-9100, 6565], r: 700, far: 3800, runways: [{ a: [-9500, 6950], b: [-8700, 6180], w: 44, sand: '#8d9a62' }], taxiW: 9, taxi: [[[-9440, 6892], [-9500, 6860], [-9560, 6880]]], aprons: [],
  houses: [[-9540, 6852, 9, 6, T, { roof: '#8a7a5a', h: 2.8, wall: '#e2d6ba' }]], planes: [['cessna', -9478, 6846, T + .3], ['low', -9452, 6822, T + .3]], cars: [-9566, 6868, T, 4], socks: [[-9300, 6700]], trees: [[-9600, 6800, 80, 10], [-8980, 6330, 120, 16, 'bush'], [-9230, 6830, 120, 16, 'bush']],
});
export const RUNWAY = AIRFIELD.runway;
