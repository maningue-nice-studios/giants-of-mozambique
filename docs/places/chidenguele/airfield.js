// The airport of Xai-Xai at Chongoene, as OpenStreetMap and the satellite have it: one long new runway in red bush, a taxiway, an apron and a terminal. We take off towards the sea and come back from it. The look of the terminal is a guess, the parked aeroplanes are invented.
import { field } from '../../js/scenery/landmarks/field.js';
export const AIRFIELD = field({
  at: [-3946, -10700], r: 1000, far: 5200, runways: [{ a: [-3926, -11600], b: [-3966, -9803], w: 45, tar: '#8d8a84' }], taxiW: 18, taxi: [[[-3952, -10412], [-4060, -10412], [-4180, -10416]]], aprons: [[[-4250, -10570], [-4250, -10400], 130, '#a5a199']],
  houses: [[-4356, -10490, 62, 20, 1.55, { roof: '#5f7f9a', h: 7.5, wall: '#eceae2' }], [-4300, -10340, 22, 12, 1.55, { roof: '#d6d3ca', h: 5, wall: '#e9e6dc' }]], planes: [['low', -4240, -10440, 1.6], ['cessna', -4218, -10530, 1.5]], cars: [-4440, -10480, 1.55, 6], socks: [[-3890, -11300], [-4005, -10060]], trees: [[-4200, -10900, 140, 20, 'bush'], [-3700, -10400, 160, 30, 'bush'], [-3700, -11100, 160, 24, 'bush']],
});
export const RUNWAY = AIRFIELD.runway;
