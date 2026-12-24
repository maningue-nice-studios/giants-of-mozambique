// The animals of the plains south of Maputo Bay: elephant, plains zebra and hippopotamus. Built with the kit of the shore: solids, a rig, movements.
// Metres, +z forwards, feet at y = 0. The elephant is a grown cow, 2.6 m at the shoulder; savanna.js makes bulls larger and calves smaller.
import * as THREE from 'three';
import { smooth, noise2 } from '../shared.js';
import { cone, ball, ell, chain, mirror, makeRig, part, bead } from './shorekit.js';
import { SPEC, quad, bump } from './shoremodels.js';
export { species } from './shoremodels.js';
const { sin, PI } = Math, sin1 = u => sin(u * PI * 2);

// ------------------------------------------------------------------------------------------------ elephant
SPEC.elephant = () => {
  const skin = '#77706a', dark = '#5f5954', ivory = '#e6dcc4', legs = { fore: [[.40, 1.62, .70], [.40, .92, .74], [.40, .16, .70]], hind: [[.37, 1.58, -.86], [.38, .90, -.74], [.38, .16, -.90]] };
  const rig = makeRig({ hips: { at: [0, 1.8, -.7] }, chest: { at: [0, 1.85, .2], parent: 'hips' }, neck: { at: [0, 2.1, .95], parent: 'chest' }, head: { at: [0, 2.2, 1.2], parent: 'neck' }, trunk: { at: [0, 1.95, 1.74], parent: 'head' }, trunk2: { at: [0, 1.42, 1.90], parent: 'trunk' }, trunk3: { at: [0, .95, 1.92], parent: 'trunk2' }, trunk4: { at: [0, .52, 1.88], parent: 'trunk3' },
    earL: { at: [.36, 2.22, 1.16], parent: 'head', mirror: true }, foreL: { at: legs.fore[0], parent: 'chest', mirror: true }, wristL: { at: legs.fore[1], parent: 'foreL', mirror: true }, padL: { at: legs.fore[2], parent: 'wristL', mirror: true }, hindL: { at: legs.hind[0], parent: 'hips', mirror: true }, kneeL: { at: legs.hind[1], parent: 'hindL', mirror: true }, soleL: { at: legs.hind[2], parent: 'kneeL', mirror: true }, tail: { at: [0, 2.02, -1.48], parent: 'hips' } });
  const prims = [ell([0, 1.72, .02], [.70, .74, 1.05], { color: skin, bone: 'chest', k: .3 }), ell([0, 1.92, .55], [.52, .60, .52], { color: skin, bone: 'chest', k: .3 }), ell([0, 1.86, -.85], [.60, .66, .66], { color: skin, bone: 'hips', k: .3 }), ell([0, 1.40, -.15], [.60, .50, .85], { color: skin, bone: 'chest', k: .25 }), ell([0, 2.28, -.70], [.22, .20, .50], { color: skin, bone: 'hips', k: .25 }),
    cone([0, 2.05, .85], .48, [0, 2.15, 1.25], .38, { color: skin, bone: 'neck', k: .25 }), ell([0, 2.24, 1.38], [.36, .42, .38], { color: skin, bone: 'head', k: .16 }), ell([.14, 2.46, 1.34], [.2, .2, .24], { color: skin, bone: 'head', k: .12 }), ell([-.14, 2.46, 1.34], [.2, .2, .24], { color: skin, bone: 'head', k: .12 }), ell([0, 1.86, 1.42], [.22, .20, .26], { color: skin, bone: 'head', k: .12 }), cone([0, 1.74, 1.46], .10, [0, 1.62, 1.60], .05, { color: dark, bone: 'head', k: .06 }),
    chain([[0, 2.12, 1.62, .25], [0, 1.85, 1.78, .195], [0, 1.42, 1.90, .145]], { color: skin, bone: 'trunk', k: .1 }), chain([[0, 1.42, 1.90, .145], [0, .95, 1.92, .11]], { color: skin, bone: 'trunk2', k: .05 }), chain([[0, .95, 1.92, .11], [0, .52, 1.88, .083]], { color: skin, bone: 'trunk3', k: .05 }), chain([[0, .52, 1.88, .083], [0, .20, 1.80, .062], [0, .12, 1.86, .055]], { color: dark, bone: 'trunk4', k: .04 }),
    mirror([ell([.56, 2.10, 1.00], [.085, .62, .44], { color: skin, bone: 'earL', k: .05, rot: [.12, -.5, .10] }), ell([.54, 1.70, 1.06], [.075, .36, .26], { color: skin, bone: 'earL', k: .06, rot: [.1, -.5, .1] }),
      chain([[.17, 1.80, 1.62, .058], [.21, 1.54, 1.78, .044], [.22, 1.38, 1.98, .034], [.19, 1.36, 2.14, .018]], { color: ivory, bone: 'head', k: .012 }),
      chain([[.36, 1.70, .66, .30], [.40, 1.25, .73, .225], [.40, .92, .74, .185]], { color: skin, bone: 'foreL', k: .14 }), chain([[.40, .92, .74, .18], [.40, .50, .71, .155], [.40, .20, .70, .17]], { color: skin, bone: 'wristL', k: .05 }), cone([.40, .16, .70], .18, [.40, .09, .72], .20, { color: dark, bone: 'padL', k: .04, flat: [1, .8, 1.05] }),
      chain([[.33, 1.68, -.86, .38], [.38, 1.25, -.78, .27], [.38, .90, -.74, .195]], { color: skin, bone: 'hindL', k: .16 }), chain([[.38, .90, -.74, .19], [.38, .50, -.86, .145], [.38, .20, -.90, .15]], { color: skin, bone: 'kneeL', k: .05 }), cone([.38, .16, -.90], .16, [.38, .08, -.86], .18, { color: dark, bone: 'soleL', k: .04, flat: [.95, .8, 1.1] })]),
    chain([[0, 2.10, -1.42, .06], [0, 1.6, -1.56, .036], [0, 1.12, -1.56, .025]], { color: dark, bone: 'tail', k: .04 }), cone([0, 1.12, -1.56], .035, [0, .92, -1.56], .05, { color: '#2a2624', bone: 'tail', k: .02 })];
  const g = quad(legs, ['fore', 'wrist', 'pad'], ['hind', 'knee', 'sole'], [1, 1]);
  const ears = (b, u, n = 3, k = .28, base = .1) => { const f = base + k * (.5 + .5 * sin1(u * n)); b.earL.rotation.y = -f; b.earR.rotation.y = f; }, tail = (b, u, n = 2) => { b.tail.rotation.set(.04, 0, .16 * sin1(u * n)); };
  const hang = (b, u, k = 1) => { b.trunk.rotation.set(.02 * sin1(u * 2), 0, .07 * k * sin1(u)); b.trunk2.rotation.set(.03 * sin1(u * 2 - .1), 0, .10 * k * sin1(u - .08)); b.trunk3.rotation.set(-.05, 0, .13 * k * sin1(u - .16)); b.trunk4.rotation.set(-.12, 0, .14 * k * sin1(u - .24)); };
  return { sp: 5, rig, prims, trunk: [1.75, 1, .8], length: 3.6, cells: [.042, .090, .19, .36], px: [150, 56, 18, 1.6], fat: .34, coat: { scale: .42, comb: 1, bump: 1.1, vary: .30, dry: .93, soaked: .34, dark: .45 },
    displace: (x, y, z) => .010 * (noise2(x * 9 + z * 5, y * 16) - .5) + .006 * (noise2(z * 26 + 40, y * 26) - .5), // folds in the skin
    parts: k => [1, -1].map(s => part(bead([s * .325, 2.21, 1.60], .034, k ? 5 : 8), '#120d09', rig, 'head')),
    clips: {
      stand: { n: 40, pose(b, u) { ears(b, u, 4); tail(b, u, 3); hang(b, u); b.head.rotation.set(.05 + .02 * sin1(u), .05 * sin1(u), 0); g.plant(b, [0, 0, 0, 0], [.10, -.08, -.10, .10]); } },
      feed: { n: 48, pose(b, u) { ears(b, u, 3, .2); tail(b, u, 3); const up = bump(u, .42, .72, .10), pull = sin1(u * 6) * (1 - up) * .05; b.head.rotation.x = .16 - .1 * up; b.trunk.rotation.x = .20 - .10 * up + pull; b.trunk2.rotation.x = .16 + .55 * up; b.trunk3.rotation.x = .10 + 1.35 * up; b.trunk4.rotation.x = .35 + 1.15 * up; g.plant(b, [0, 0, 0, 0], [.14, -.12, .10, -.12]); } }, // a tuft of grass, and up to the mouth
      dust: { n: 48, pose(b, u) { ears(b, u, 2, .3, .35); tail(b, u, 2); const up = bump(u, .30, .62, .12); b.head.rotation.x = .14 - .34 * up; b.trunk.rotation.x = .12 - 1.25 * up; b.trunk2.rotation.x = .08 - .95 * up; b.trunk3.rotation.x = .1 - .9 * up; b.trunk4.rotation.x = .3 - .7 * up; g.plant(b, [0, 0, 0, 0], [.05, -.05, .06, -.08]); } }, // trunk up over the back
      drink: { n: 48, pose(b, u) { ears(b, u, 3, .2); tail(b, u, 2); const up = bump(u, .50, .80, .08); b.head.rotation.x = .30 - .2 * up; b.neck.rotation.x = .12; b.trunk.rotation.x = -.18 + .1 * up; b.trunk2.rotation.x = -.02 + .7 * up; b.trunk3.rotation.x = 1.45 * up; b.trunk4.rotation.x = .1 + 1.1 * up; g.plant(b, [0, 0, 0, 0], [.10, -.05, .05, -.08]); } },
      walk: { n: 32, pose(b, u) { ears(b, u, 1, .24, .06); tail(b, u, 1); hang(b, u, 1.2); b.head.rotation.x = .04 + .035 * sin1(u * 2); b.hips.position.y += .02 * sin1(u * 2); b.hips.rotation.z = .02 * sin1(u); g.gait(b, u, { stride: 2.1, duty: .66, lift: .16, ph: [.25, .75, 0, .5], fold: .45 }); } } },
    strideLen: { walk: 2.1 }, look: { points: [['head', [0, 2.3, 1.6]], ['trunk3', [0, .8, 1.9]], ['chest', [0, 2.4, .3]], ['hips', [0, 2.4, -.8]], ['padL', [.4, .15, .7]], ['soleR', [-.38, .15, -.9]], ['earL', [.7, 2.2, .9]]] } };
};

// ------------------------------------------------------------------------------------------------ plains zebra: the horse of the shore, stockier, with a mane that stands up; the stripes are drawn in shorekit.js
SPEC.zebra = () => {
  const s = SPEC.beach_horse(), pt = '#1b1613'; s.sp = 4; s.paint = null; s.length = 2.1;
  s.prims = s.prims.flat(9).filter(p => !(p.color === pt && p.flat?.[0] === .6) && !/^tail/.test(p.bone)); // the locks that hang down, and the horse's tail
  s.prims.push(chain([[0, 1.28, -.76, .045], [0, 1.12, -.90, .032], [0, .92, -.95, .028]], { color: '#4a3324', bone: 'tail', k: .03 }), chain([[0, .92, -.95, .034], [0, .70, -.95, .05], [0, .50, -.94, .022]], { color: pt, bone: 'tail2', k: .02 }), chain([[0, 1.45, .30, .035], [0, 1.60, .48, .055], [0, 1.76, .66, .055], [0, 1.83, .84, .04]], { color: pt, bones: ['neck', 'neck', 'neck2'], k: .03 }), ell([0, 1.0, -.02], [.29, .29, .5], { color: '#4a3324', bone: 'chest', k: .14 })); s.prims = s.prims.flat(9);
  return s;
};

// ------------------------------------------------------------------------------------------------ hippopotamus
SPEC.hippo = () => {
  const skin = '#5d4f4b', pink = '#a3786a', legs = { fore: [[.36, .72, .72], [.37, .42, .74], [.37, .10, .72]], hind: [[.36, .72, -.80], [.37, .42, -.72], [.37, .10, -.82]] };
  const rig = makeRig({ hips: { at: [0, .9, -.6] }, chest: { at: [0, .9, .2], parent: 'hips' }, neck: { at: [0, 1.0, .85], parent: 'chest' }, head: { at: [0, 1.05, 1.15], parent: 'neck' }, jaw: { at: [0, .82, 1.30], parent: 'head' }, earL: { at: [.2, 1.36, 1.20], parent: 'head', mirror: true }, foreL: { at: legs.fore[0], parent: 'chest', mirror: true }, wristL: { at: legs.fore[1], parent: 'foreL', mirror: true }, padL: { at: legs.fore[2], parent: 'wristL', mirror: true }, hindL: { at: legs.hind[0], parent: 'hips', mirror: true }, kneeL: { at: legs.hind[1], parent: 'hindL', mirror: true }, soleL: { at: legs.hind[2], parent: 'kneeL', mirror: true }, tail: { at: [0, 1.1, -1.42], parent: 'hips' } });
  const prims = [ell([0, .90, -.05], [.66, .60, 1.12], { color: skin, bone: 'chest', k: .25 }), ell([0, .95, -.80], [.58, .56, .62], { color: skin, bone: 'hips', k: .25 }), ell([0, .70, -.1], [.58, .44, 1.0], { color: pink, bone: 'chest', k: .2 }), cone([0, 1.0, .62], .52, [0, 1.06, 1.10], .38, { color: skin, bone: 'neck', k: .25 }),
    ell([0, 1.10, 1.22], [.31, .27, .33], { color: skin, bone: 'head', k: .14 }), cone([0, 1.08, 1.35], .25, [0, 1.00, 1.78], .23, { color: skin, bone: 'head', k: .12, flat: [1.05, .8, 1] }), ell([0, .98, 1.93], [.33, .20, .22], { color: skin, bone: 'head', k: .12 }), cone([0, .84, 1.32], .22, [0, .76, 1.88], .21, { color: pink, bone: 'jaw', k: .05, flat: [1.2, .62, 1] }),
    mirror([ball([.21, 1.33, 1.36], .075, { color: skin, bone: 'head', k: .07 }), ball([.15, 1.15, 1.98], .062, { color: skin, bone: 'head', k: .05 }), ell([.24, 1.43, 1.19], [.045, .085, .05], { color: pink, bone: 'earL', k: .03 }), cone([.16, .84, 1.86], .032, [.17, 1.0, 1.90], .02, { color: '#d9c9a4', bone: 'jaw', k: .01 }),
      chain([[.33, .80, .70, .26], [.37, .42, .74, .17]], { color: skin, bone: 'foreL', k: .14 }), cone([.37, .42, .74], .165, [.37, .16, .72], .13, { color: skin, bone: 'wristL', k: .05 }), cone([.37, .12, .72], .14, [.37, .07, .80], .15, { color: skin, bone: 'padL', k: .04, flat: [1.05, .7, 1.1] }),
      chain([[.32, .84, -.80, .32], [.37, .42, -.72, .18]], { color: skin, bone: 'hindL', k: .16 }), cone([.37, .42, -.72], .17, [.37, .16, -.82], .125, { color: skin, bone: 'kneeL', k: .05 }), cone([.37, .12, -.82], .13, [.37, .07, -.76], .15, { color: skin, bone: 'soleL', k: .04, flat: [1.05, .7, 1.1] })]),
    chain([[0, 1.10, -1.38, .06], [0, .80, -1.48, .045]], { color: skin, bone: 'tail', k: .05, flat: [.6, 1, 1] })];
  const g = quad(legs, ['fore', 'wrist', 'pad'], ['hind', 'knee', 'sole'], [1, 1]), ears = (b, u) => { const f = .5 * bump(u, .2, .26, .02) * sin1(u * 22); b.earL.rotation.z = f; b.earR.rotation.z = -f; }, still = b => g.plant(b, [0, 0, 0, 0], [.05, -.05, .05, -.05]);
  return { sp: 6, rig, prims, trunk: [.9, 1, .7], length: 3.4, cells: [.036, .072, .15, .28], px: [140, 52, 17, 1.6], fat: .25, coat: { scale: .5, comb: 1, bump: .35, vary: .18, dry: .55, soaked: .22, dark: .62 },
    parts: k => [1, -1].map(s => part(bead([s * .255, 1.355, 1.385], .034, k ? 5 : 8), '#120b08', rig, 'head')),
    clips: {
      float: { n: 40, pose(b, u) { ears(b, u); b.head.rotation.set(-.10 + .03 * sin1(u), .10 * sin1(u), 0); b.hips.position.y += .02 * sin1(u); still(b); } },
      watch: { n: 40, pose(b, u) { ears(b, u); b.head.rotation.set(-.16, .5 * smooth(.1, .2, u) * smooth(.6, .5, u) - .4 * smooth(.65, .75, u) * smooth(1, .9, u), 0); still(b); } },
      yawn: { n: 48, pose(b, u) { const k = bump(u, .28, .72, .14); ears(b, u); b.neck.rotation.x = -.18 * k; b.head.rotation.x = -.12 - .55 * k; b.jaw.rotation.x = 1.15 * k; still(b); } }, // the famous yawn, which is no yawn at all
      graze: { n: 40, pose(b, u) { ears(b, u); b.neck.rotation.x = .42; b.head.rotation.set(.42 + .05 * sin1(u * 4), .12 * sin1(u), 0); still(b); } },
      walk: { n: 28, pose(b, u) { b.head.rotation.x = .08 + .03 * sin1(u * 2); g.gait(b, u, { stride: 1.2, duty: .64, lift: .09, ph: [.25, .75, 0, .5] }); } } },
    strideLen: { walk: 1.2 }, look: { points: [['head', [0, 1.3, 1.3]], ['head', [0, 1.1, 2.0]], ['chest', [0, 1.45, .2]], ['hips', [0, 1.45, -.7]]] } };
};
