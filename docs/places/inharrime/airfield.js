// The airfield of Quissico: a strip of sand and grass on the edge of the town, from OpenStreetMap and the satellite picture. We take off towards the lagoon and come back the same way. The hut, the windsock and the parked aeroplane are invented.
import { field } from '../../js/scenery/landmarks/field.js';
export const AIRFIELD = field({
  at: [-23737, 15415], r: 520, far: 3600, runways: [{ a: [-23825, 15010], b: [-23650, 15821], w: 24, sand: '#a98a62' }], taxiW: 7, taxi: [[[-23772, 15290], [-23800, 15296], [-23826, 15300]]], aprons: [],
  houses: [[-23846, 15318, 9, 6, 1.36, { roof: '#9aa0a0', h: 2.9, wall: '#e6e1d3' }]], planes: [['cessna', -23812, 15278, 1.5]], cars: [-23850, 15290, 1.36, 2], socks: [[-23700, 15230]], trees: [[-23870, 15360, 70, 14], [-23700, 15560, 60, 14, 'bush'], [-23640, 15300, 80, 12]],
});
export const RUNWAY = AIRFIELD.runway;
