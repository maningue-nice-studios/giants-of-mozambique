// The two airfields of this flight: Nacala, where we take off towards the town, and Lumbo on the mainland opposite the Ilha, where we land towards the north. Runways: OurAirports; taxiways, aprons and buildings of Nacala: OpenStreetMap. Which aeroplanes stand there is invented.
import { field, along } from '../../js/scenery/landmarks/field.js';
const T = along([439, -26467], [672, -29109]);
export const AIRFIELD = field({
  at: [100, -27300], r: 1500, far: 5200, runways: [{ a: [688, -29329], b: [419, -26247], w: 45, marks: true }],
  taxi: [[[646, -28822], [462, -28839], [435, -28818], [362, -28012], [325, -27604], [291, -27165], [221, -26424], [237, -26368], [428, -26350]], [[362, -28012], [573, -27996]], [[288, -27608], [17, -27630], [-88, -27641]], [[285, -27087], [245, -27046], [155, -27053], [113, -27020]], [[356, -27121], [422, -27206], [491, -27330]]],
  aprons: [[[50, -26882], [62, -27120], 142], [[-120, -27642], [-102, -27934], 86], [[90, -27420], [70, -27830], 78]],
  halls: [{ at: [-122, -27018], w: 210, d: 62, h: 12, ry: T, roof: 'curve', wall: '#e6e3dc' }, { at: [-166, -27897], w: 72, d: 33, h: 9, ry: T, roof: 'flat', wall: '#dcd5c4' }],
  tower: [58, -27385, 26], fence: null, houses: [[45, -27247, 56, 18, T, { roof: '#9aa0a0', h: 5 }]],
  planes: [['jet', 40, -27010, 1.65], ['twin', -100, -27760, 1.6], ['cessna', -100, -27830, 1.7], ['cessna', -98, -27860, 1.5], ['low', 85, -27560, 1.6]],
  cars: [-230, -27020, T, 26], socks: [[500, -26500], [560, -29000]], trees: [[-260, -27250, 160, 26], [780, -27600, 260, 40, 'bush'], [250, -28500, 160, 24, 'bush']],
});
export const RUNWAY = AIRFIELD.runway;
export const STRIP = field({
  name: 'strip', at: [-4330, 32400], r: 900, far: 3800, runways: [{ a: [-4291, 33420], b: [-4269, 31915], w: 30, sand: '#a97f5c' }], taxiW: 12, taxi: [[[-4274, 32443], [-4567, 32186], [-4695, 32075]], [[-4267, 31937], [-4377, 31914], [-4632, 32129]]], aprons: [],
  houses: [[-4705, 32050, 26, 11, .85, { roof: '#a4553f', h: 4.2, wall: '#e9e0c9' }], [-4450, 31890, 12, 7, .1, { roof: '#9aa0a0', h: 3, wall: '#ece5d4' }]], planes: [['cessna', -4655, 32110, .9], ['low', -4625, 32092, .8]], cars: [-4735, 32085, .85, 4], socks: [[-4235, 32700]], trees: [[-4760, 32000, 90, 14], [-4440, 32700, 120, 22, 'bush'], [-4120, 32500, 110, 20, 'bush']],
});
