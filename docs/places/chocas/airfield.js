// The two strips of this flight: Matibane, where we take off, and Lumbo opposite the Ilha, where we land from the north. The profile of the district (2012) gives Matibane a strip of 800 by 30 metres, but not where it lies: this place south of the village is a guess. Lumbo: OurAirports and the satellite picture. Which aeroplanes stand there is invented.
import { field, along } from '../../js/scenery/landmarks/field.js';
const T = along([4300, 13650], [3450, 13560]);
export const AIRFIELD = field({
  at: [3900, 13600], r: 700, far: 3800, runways: [{ a: [4300, 13650], b: [3450, 13560], w: 30, sand: '#b58a63' }], taxiW: 12, taxi: [[[4180, 13640], [4186, 13585]]], aprons: [],
  houses: [[4215, 13556, 15, 8, T, { roof: '#9aa0a0', h: 3.2, wall: '#e9e0c9' }]], planes: [['cessna', 4170, 13570, .5]], cars: [4245, 13560, T, 3], socks: [[4060, 13570]], trees: [[4300, 13545, 60, 10], [3800, 13500, 260, 22, 'bush'], [3800, 13690, 260, 18, 'bush']],
});
export const RUNWAY = AIRFIELD.runway;
export const STRIP = field({
  name: 'strip', at: [-4330, 32400], r: 900, far: 3800, runways: [{ a: [-4269, 31915], b: [-4291, 33420], w: 30, sand: '#a97f5c' }], taxiW: 12, taxi: [[[-4274, 32443], [-4567, 32186], [-4695, 32075]], [[-4267, 31937], [-4377, 31914], [-4632, 32129]]], aprons: [],
  houses: [[-4705, 32050, 26, 11, .85, { roof: '#a4553f', h: 4.2, wall: '#e9e0c9' }], [-4450, 31890, 12, 7, .1, { roof: '#9aa0a0', h: 3, wall: '#ece5d4' }]], planes: [['cessna', -4655, 32110, .9], ['low', -4625, 32092, .8]], cars: [-4735, 32085, .85, 4], socks: [[-4235, 32700]], trees: [[-4760, 32000, 90, 14], [-4440, 32700, 120, 22, 'bush'], [-4120, 32500, 110, 20, 'bush']],
});
