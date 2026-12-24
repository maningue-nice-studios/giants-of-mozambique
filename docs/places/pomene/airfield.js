// The two airfields of this flight. Massinga: a strip of red earth west of the town, as the satellite has it. Pomene: a strip of grass and sand behind the mangroves, from OpenStreetMap; we land there towards the north. The huts, the windsocks and the parked aeroplanes are invented.
import { field } from '../../js/scenery/landmarks/field.js';
export const AIRFIELD = field({
  at: [-15840, 24640], r: 480, far: 3600, runways: [{ a: [-15967, 24248], b: [-15712, 25020], w: 26, sand: '#96694a' }], taxiW: 7, taxi: [[[-15860, 24545], [-15820, 24540], [-15780, 24536]]], aprons: [],
  houses: [[-15775, 24560, 9, 6, 1.25, { roof: '#9aa0a0', h: 2.9, wall: '#e6e1d3' }]], planes: [['cessna', -15800, 24520, 1.4]], cars: [-15768, 24535, 1.25, 2], socks: [[-15965, 24420]], trees: [[-15740, 24600, 60, 12], [-15960, 24760, 80, 20, 'bush'], [-15690, 24460, 80, 14]],
});
export const RUNWAY = AIRFIELD.runway;
export const STRIP = field({
  name: 'strip', at: [8585, -19570], r: 420, far: 3600, runways: [{ a: [8648, -19215], b: [8522, -19930], w: 18, sand: '#b39d78' }], taxiW: 7, taxi: [], aprons: [],
  houses: [[8650, -19700, 8, 5, 1.4, { roof: '#8d8474', h: 2.7, wall: '#d9cdb2' }]], planes: [['low', 8606, -19700, 1.5]], cars: [8660, -19680, 1.4, 2], socks: [[8545, -19500]], trees: [[8690, -19620, 60, 10], [8490, -19380, 90, 26, 'bush'], [8700, -19820, 70, 20, 'bush']],
});
