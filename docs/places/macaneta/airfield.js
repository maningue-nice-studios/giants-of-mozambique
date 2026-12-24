// A strip of grass behind the village of Macaneta. There is none on the map: it was invented for the game, on flat ground between the dunes and the river. So were the hut, the windsock and the parked aeroplane.
import { field } from '../../js/scenery/landmarks/field.js';
export const AIRFIELD = field({
  at: [-14145, 23160], r: 560, far: 3600, runways: [{ a: [-14330, 23620], b: [-13960, 22700], w: 24, sand: '#a99f6c' }], taxiW: 7, taxi: [[[-14190, 23272], [-14160, 23262], [-14132, 23250]]], aprons: [],
  houses: [[-14100, 23262, 8, 5, 1.95, { roof: '#8f9a78', h: 2.8, wall: '#e8dfc8' }]], planes: [['cessna', -14122, 23218, 1.95]], cars: [-14092, 23290, 1.95, 2], socks: [[-14226, 23270]], trees: [[-14070, 23330, 60, 12], [-14010, 23060, 80, 16, 'bush'], [-14320, 23240, 70, 12, 'bush']],
});
export const RUNWAY = AIRFIELD.runway;
