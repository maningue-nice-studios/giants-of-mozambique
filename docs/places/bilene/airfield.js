// The old airfield of Bilene, as OpenStreetMap and the satellite have it: one strip, tired asphalt with the grass coming in. No scheduled flight uses it any more. The hut and the parked aeroplanes are invented.
import { field } from '../../js/scenery/landmarks/field.js';
export const AIRFIELD = field({
  at: [-2950, -1480], r: 460, far: 3600, runways: [{ a: [-2994, -1821], b: [-2908, -1142], w: 20, tar: '#8a8076' }], taxiW: 9, taxi: [[[-2966, -1600], [-2925, -1592], [-2905, -1590]]], aprons: [[[-2900, -1620], [-2890, -1562], 30, '#93897b']],
  houses: [[-2862, -1606, 14, 7, 1.45, { roof: '#9aa0a0', h: 3.1, wall: '#e6e1d3' }]], planes: [['cessna', -2896, -1612, 1.6], ['low', -2892, -1574, 1.7]], cars: [-2856, -1575, 1.45, 3], socks: [[-2975, -1740]], trees: [[-2850, -1650, 60, 14], [-3060, -1500, 80, 22, 'bush'], [-2820, -1420, 80, 16]],
});
export const RUNWAY = AIRFIELD.runway;
