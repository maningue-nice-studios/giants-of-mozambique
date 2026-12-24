// The airfield of Ponta do Ouro: two strips of sand that cross, on the plain behind the village, as the satellite sees them. We use the one that runs north. The hut, the windsocks and the parked aeroplanes are invented.
import { field } from '../../js/scenery/landmarks/field.js';
export const AIRFIELD = field({
  at: [-4110, 37440], r: 640, far: 3800, runways: [{ a: [-4230, 37800], b: [-3990, 37080], w: 24, sand: '#c2a888' }], taxiW: 8, taxi: [[[-4070, 37325], [-3990, 37300], [-3930, 37282]], [[-4070, 37325], [-4200, 37205], [-4420, 37120]]], aprons: [],
  houses: [[-3900, 37300, 10, 6, 1.25, { roof: '#9aa39a', h: 3, wall: '#ece5d4' }]], planes: [['cessna', -3935, 37248, 1.25], ['low', -3925, 37320, 1.25]], cars: [-3880, 37330, 1.25, 3], socks: [[-3960, 37210], [-4260, 37700]], trees: [[-3860, 37260, 60, 10], [-4340, 37500, 90, 14, 'bush'], [-3980, 37620, 90, 14, 'bush']],
});
export const RUNWAY = AIRFIELD.runway;
