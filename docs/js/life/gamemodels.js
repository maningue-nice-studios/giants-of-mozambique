// The game of the floodplain of Gorongosa: lions (lion, lioness and cubs), waterbuck (cows, and bulls with horns), buffalo and the Nile crocodile. Built with the kit of the shore, as in savannamodels.js.
// Metres, +z forwards, feet at y = 0.
import * as THREE from 'three';
import { clamp, smooth, noise2 } from '../shared.js';
import { cone, ball, ell, chain, mirror, makeRig, part, bead } from './shorekit.js';
import { SPEC, quad, bump } from './shoremodels.js';
import './savannamodels.js';
const { sin, PI, hypot } = Math, sin1 = u => sin(u * PI * 2), hex = h => new THREE.Color(h), mix = (c, h, k) => c.lerp(h, clamp(k));

// ------------------------------------------------------------------------------------------------ lions. male: the mane, a heavier head and chest
const cat = male => () => {
  const fur = '#a78a62', pale = '#d8c29a', dark = '#3a2a1c', mane = '#6f4a28', deep = '#3f2a1a', legs = { fore: [[.15, .70, .36], [.145, .36, .34], [.145, .07, .36]], hind: [[.13, .72, -.46], [.14, .27, -.64], [.14, .06, -.54]] };
  const rig = makeRig({ hips: { at: [0, .78, -.42] }, chest: { at: [0, .80, .10], parent: 'hips' }, neck: { at: [0, .90, .46], parent: 'chest' }, head: { at: [0, 1.00, .68], parent: 'neck' }, jaw: { at: [0, .93, .80], parent: 'head' },
    foreL: { at: legs.fore[0], parent: 'chest', mirror: true }, wristL: { at: legs.fore[1], parent: 'foreL', mirror: true }, padL: { at: legs.fore[2], parent: 'wristL', mirror: true }, hindL: { at: legs.hind[0], parent: 'hips', mirror: true }, hockL: { at: legs.hind[1], parent: 'hindL', mirror: true }, toeL: { at: legs.hind[2], parent: 'hockL', mirror: true }, tail: { at: [0, .86, -.72], parent: 'hips' }, tail2: { at: [0, .52, -.96], parent: 'tail' } });
  const f = (o = {}) => ({ color: fur, bone: 'chest', k: .1, ...o });
  const prims = [ell([0, .76, .02], [.185, .215, .50], f()), ell([0, .77, .32], [.20, .25, .26], f()), ell([0, .78, -.46], [.18, .21, .30], f({ bone: 'hips' })), ell([0, .66, -.1], [.15, .14, .42], f({ color: pale })), cone([0, .84, .40], .185, [0, .97, .66], .145, f({ bone: 'neck' })),
    ell([0, 1.02, .74], [.135, .135, .155], f({ bone: 'head', k: .06 })), ell([0, .982, .890], [.082, .064, .105], f({ bone: 'head', k: .05 })), ell([0, .955, .90], [.068, .040, .075], f({ color: pale, bone: 'head', k: .03 })), ell([0, .915, .86], [.052, .032, .085], f({ color: pale, bone: 'jaw', k: .025 })), ell([0, 1.010, .982], [.038, .024, .020], f({ color: dark, bone: 'head', k: .012 })),
    mirror([ell([.108, 1.128, .685], [.048, .052, .026], f({ bone: 'head', k: .025 })), ell([.110, 1.125, .702], [.028, .032, .018], f({ color: dark, bone: 'head', k: .012 })), ell([.060, 1.026, .868], [.028, .014, .018], f({ color: pale, bone: 'head', k: .015 })),
      chain([[.12, .74, .34, .135], [.145, .54, .34, .088], [.145, .36, .34, .068]], f({ bone: 'foreL', k: .08 })), chain([[.145, .36, .34, .066], [.145, .20, .35, .054], [.145, .09, .36, .058]], f({ bone: 'wristL', k: .04 })), ell([.145, .05, .40], [.066, .05, .095], f({ bone: 'padL', k: .03 })),
      chain([[.11, .74, -.44, .175], [.135, .54, -.44, .120], [.14, .40, -.54, .074], [.14, .27, -.64, .052]], f({ bone: 'hindL', k: .09 })), chain([[.14, .27, -.64, .050], [.14, .15, -.60, .044], [.14, .08, -.55, .052]], f({ bone: 'hockL', k: .03 })), ell([.14, .046, -.49], [.060, .046, .092], f({ bone: 'toeL', k: .03 }))]),
    chain([[0, .86, -.70, .050], [0, .72, -.86, .034], [0, .52, -.96, .027]], f({ bone: 'tail', k: .05 })), chain([[0, .52, -.96, .027], [0, .30, -.98, .023], [0, .16, -.92, .022]], f({ bone: 'tail2', k: .02 })), ell([0, .12, -.89], [.034, .065, .038], f({ color: dark, bone: 'tail2', k: .02 }))];
  if (male) prims.push(ell([0, .93, .50], [.245, .30, .235], f({ color: mane, bone: 'neck', k: .07 })), ell([0, .76, .52], [.185, .26, .17], f({ color: deep, bone: 'neck', k: .08 })), ell([0, 1.10, .50], [.13, .11, .22], f({ color: deep, bone: 'neck', k: .07 })), ell([0, 1.03, .645], [.205, .215, .10], f({ color: mane, bone: 'head', k: .05 })), ell([0, .86, .70], [.12, .13, .10], f({ color: deep, bone: 'head', k: .05 })), mirror([ell([.15, 1.02, .63], [.07, .16, .08], f({ color: '#8d6236', bone: 'head', k: .04 }))]));
  const g = quad(legs, ['fore', 'wrist', 'pad'], ['hind', 'hock', 'toe'], [1, -1]), tail = (b, u, k = 1) => { b.tail.rotation.set(-.1, 0, .22 * k * sin1(u * 2)); b.tail2.rotation.set(-.3 * k, 0, .5 * k * sin1(u * 2 - .15)); };
  const down = (b, u) => { b.hips.position.y -= .535; for (const s of ['L', 'R']) { const o = s === 'L' ? 1 : -1; b['fore' + s].rotation.set(-1.32, 0, .10 * o); b['wrist' + s].rotation.x = -.22; b['pad' + s].rotation.x = 1.50; b['hind' + s].rotation.set(-1.15, 0, .30 * o); b['hock' + s].rotation.x = 1.42 - 2.6 + 2.35; b['toe' + s].rotation.x = -.1; } b.tail.rotation.set(-.62, .5, 0); b.tail2.rotation.set(-.42, .5 + .3 * bump(u, .3, .4, .05), 0); };
  return { sp: 8, rig, prims, trunk: [.78, 1, .5], length: 1.9, cells: male ? [.0205, .042, .09, .17] : [.0195, .040, .088, .17], px: [125, 46, 15, 1.4], fat: .2, coat: { scale: .34, comb: 1.6, bump: male ? .9 : .6, vary: .26, dry: .88, soaked: .4, dark: .5 },
    displace: male ? (x, y, z) => z > .30 && z < .74 && hypot(x, y - .93) > .16 ? .016 * (noise2(x * 34 + z * 20, y * 26) - .4) : 0 : null, // the locks of the mane
    parts: k => [1, -1].map(s => part(bead([s * .060, 1.046, .880], .0165, k ? 5 : 8), '#1a0f06', rig, 'head')),
    paint(c, x, y, z, nx, ny) { if (c.r > .25) mix(c, hex(pale), .7 * smooth(-.2, -.9, ny)); },
    clips: {
      stand: { n: 40, pose(b, u) { tail(b, u); b.neck.rotation.set(-.02, .30 * sin1(u), 0); b.head.rotation.set(.04, .35 * sin1(u), 0); g.plant(b, [0, 0, 0, 0], [.05, -.06, -.06, .08]); } },
      lie: { n: 44, pose(b, u) { down(b, u); b.neck.rotation.set(-.12 + .02 * sin1(u * 3), .25 * sin1(u), 0); b.head.rotation.set(.10, .45 * smooth(.1, .2, u) * smooth(.6, .5, u) - .35 * smooth(.62, .7, u) * smooth(.98, .9, u), 0); b.jaw.rotation.x = .10 * (.5 + .5 * sin1(u * 16)); } }, // on its belly, paws in front, looking about; it pants a little
      yawn: { n: 48, pose(b, u) { down(b, u); const k = bump(u, .36, .62, .11); b.neck.rotation.x = -.12 - .16 * k; b.head.rotation.x = .10 - .42 * k; b.jaw.rotation.x = .95 * k; } },
      sleep: { n: 40, pose(b, u) { b.hips.position.y -= .60; b.hips.rotation.z = 1.42; const br = .012 * sin1(u * 4); b.chest.scale.set(1 + br * 2, 1 + br, 1); b.neck.rotation.set(.18, .18, 0); b.head.rotation.set(.12, .10, 0); for (const s of ['L', 'R']) { const o = s === 'L' ? 1 : -1; b['fore' + s].rotation.set(-.55 + .18 * o, 0, 0); b['wrist' + s].rotation.x = .35 - .2 * o; b['hind' + s].rotation.x = -.42 + .15 * o; b['hock' + s].rotation.x = .25; } b.tail.rotation.set(.55, 0, 0); b.tail2.rotation.set(.6 * bump(u, .5, .56, .03), 0, 0); } }, // flat on the side, as they spend most of the day
      walk: { n: 32, pose(b, u) { tail(b, u, .5); b.neck.rotation.x = .18 + .05 * sin1(u * 2); b.head.rotation.x = -.05 - .04 * sin1(u * 2); b.chest.rotation.y = .05 * sin1(u); b.hips.rotation.y = -.05 * sin1(u); b.hips.position.y += .010 * sin1(u * 2) - .012; g.gait(b, u, { stride: 1.25, duty: .64, lift: .09, ph: [.25, .75, 0, .5], fold: .7 }); } } },
    strideLen: { walk: 1.25 }, look: { points: [['head', [0, 1.05, .9]], ['head', [0, 1.12, .7]], ['chest', [0, .98, .3]], ['hips', [0, .97, -.4]], ['padL', [.145, .05, .4]], ['tail2', [0, .16, -.92]]] } };
};
SPEC.lion = cat(true); SPEC.lioness = cat(false);

// ------------------------------------------------------------------------------------------------ waterbuck: shaggy, grey-brown, a white ring round the tail and a white bib. The bulls carry long ringed horns
const buck = bull => () => {
  const fur = '#77675a', dark = '#4a3f38', white = '#e8e2d6', black = '#1d1917', horn = '#3b332c', legs = { fore: [[.14, .90, .40], [.14, .47, .40], [.14, .08, .39]], hind: [[.13, .94, -.46], [.14, .53, -.64], [.14, .08, -.57]] };
  const rig = makeRig({ hips: { at: [0, 1.05, -.42] }, chest: { at: [0, 1.04, .12], parent: 'hips' }, neck: { at: [0, 1.12, .48], parent: 'chest' }, neck2: { at: [0, 1.34, .68], parent: 'neck' }, head: { at: [0, 1.52, .82], parent: 'neck2' }, earL: { at: [.07, 1.58, .79], parent: 'head', mirror: true },
    foreL: { at: legs.fore[0], parent: 'chest', mirror: true }, kneeL: { at: legs.fore[1], parent: 'foreL', mirror: true }, hoofL: { at: legs.fore[2], parent: 'kneeL', mirror: true }, hindL: { at: legs.hind[0], parent: 'hips', mirror: true }, hockL: { at: legs.hind[1], parent: 'hindL', mirror: true }, toeL: { at: legs.hind[2], parent: 'hockL', mirror: true }, tail: { at: [0, 1.16, -.74], parent: 'hips' } });
  const f = (o = {}) => ({ color: fur, bone: 'chest', k: .12, ...o });
  const prims = [ell([0, .97, .0], [.235, .27, .55], f()), ell([0, .97, .36], [.21, .29, .26], f()), ell([0, 1.0, -.48], [.225, .25, .31], f({ bone: 'hips' })), ell([0, .80, -.12], [.18, .15, .40], f()), cone([0, 1.10, .42], .195, [0, 1.35, .68], .135, f({ bone: 'neck' })), cone([0, 1.35, .68], .135, [0, 1.50, .80], .098, f({ bone: 'neck2', k: .08 })), ell([0, 1.12, .60], [.12, .20, .12], f({ bone: 'neck', k: .09 })),
    ell([0, 1.535, .85], [.082, .088, .11], f({ bone: 'head', k: .05 })), cone([0, 1.51, .90], .070, [0, 1.41, 1.06], .046, f({ bone: 'head', k: .04 })), ell([0, 1.395, 1.075], [.045, .035, .032], f({ color: black, bone: 'head', k: .02 })),
    mirror([ell([.145, 1.605, .765], [.075, .042, .028], f({ bone: 'earL', k: .02, rot: [0, .3, .45] })), ell([.045, 1.578, .905], [.020, .016, .026], f({ color: white, bone: 'head', k: .012 })),
      chain([[.13, .94, .39, .125], [.14, .70, .41, .068], [.14, .47, .41, .045]], f({ bone: 'foreL', k: .08 })), chain([[.14, .47, .41, .043], [.14, .28, .40, .030], [.14, .12, .39, .034]], f({ color: dark, bone: 'kneeL', k: .025 })), cone([.14, .09, .39], .037, [.14, .025, .415], .044, f({ color: black, bone: 'hoofL', k: .015 })),
      chain([[.12, .98, -.48, .175], [.14, .76, -.50, .105], [.14, .53, -.64, .048]], f({ bone: 'hindL', k: .10 })), chain([[.14, .53, -.64, .046], [.14, .32, -.61, .033], [.14, .12, -.575, .035]], f({ color: dark, bone: 'hockL', k: .025 })), cone([.14, .09, -.57], .037, [.14, .025, -.545], .044, f({ color: black, bone: 'toeL', k: .015 }))]),
    chain([[0, 1.18, -.72, .030], [0, 1.0, -.80, .024], [0, .82, -.80, .026]], f({ bone: 'tail', k: .02 }))];
  if (bull) prims.push(mirror([chain([[.045, 1.60, .83, .030], [.085, 1.76, .745, .029], [.135, 1.94, .70, .024], [.165, 2.12, .735, .016], [.160, 2.24, .80, .006]], { color: horn, bone: 'head', k: .012 })]));
  const g = quad(legs, ['fore', 'knee', 'hoof'], ['hind', 'hock', 'toe'], [1, -1]), ears = (b, u) => { const q = .35 * bump(u, .3, .4, .03) * sin1(u * 14); b.earL.rotation.z = q; b.earR.rotation.z = -q; }, tail = (b, u) => b.tail.rotation.set(.05, 0, .4 * bump(u, .5, .62, .03) * sin1(u * 12));
  const W = hex(white), Dk = hex(dark), graze = (b, u, s) => { ears(b, u); tail(b, u); b.neck.rotation.set(1.28, .12 * s, 0); b.neck2.rotation.set(.34, .08 * s, 0); b.head.rotation.set(-.30 + .05 * sin1(u * 8), .10 * sin1(u), 0); g.plant(b, [0, 0, 0, 0], s > 0 ? [.14, -.12, .08, -.10] : [-.10, .15, -.08, .08]); };
  return { sp: 9, rig, prims, trunk: [1.0, 1, .4], length: 1.9, cells: [.0215, .046, .10, .19], px: [120, 44, 14, 1.3], fat: .2, coat: { scale: .22, comb: 2.6, bump: 1.4, vary: .40, dry: .92, soaked: .35, dark: .5 },
    parts: k => [1, -1].map(s => part(bead([s * .073, 1.545, .905], .0165, k ? 5 : 8), '#0c0806', rig, 'head')),
    paint(c, x, y, z, nx, ny, nz) { if (c.r < .06 || c.r > .6) return; mix(c, Dk, .45 * smooth(.62, .42, y)); if (z < -.40 && nz < .35) { const r = hypot(x / .150, (y - 1.03) / .215); mix(c, W, smooth(.78, .90, r) * smooth(1.30, 1.18, r)); } if (z > .60 && z < .95 && y > 1.24 && y < 1.44 && nz > .15 && ny < .25) mix(c, W, .9 * smooth(.62, .70, z)); if (z > 1.02) mix(c, W, .5); }, // the ring that everybody knows them by, and the white bib
    clips: { graze: { n: 40, pose: (b, u) => graze(b, u, 1) }, graze2: { n: 44, pose: (b, u) => graze(b, u, -1) },
      alert: { n: 36, pose(b, u) { ears(b, u); tail(b, u); const t = .7 * smooth(.1, .16, u) * smooth(.5, .42, u) - .5 * smooth(.6, .66, u) * smooth(.95, .88, u); b.neck.rotation.set(-.10, t * .35, 0); b.neck2.rotation.set(-.05, t * .35, 0); b.head.rotation.set(.16, t * .3, 0); g.plant(b, [0, 0, 0, 0], [.03, -.05, .05, -.08]); } },
      walk: { n: 28, pose(b, u) { ears(b, u); b.neck.rotation.x = .16 + .06 * sin1(u * 2); b.head.rotation.x = .02; b.hips.position.y += .012 * sin1(u * 2); g.gait(b, u, { stride: 1.3, duty: .63, lift: .11, ph: [.25, .75, 0, .5] }); } } },
    strideLen: { walk: 1.3 }, look: { points: [['head', [0, 1.55, .85]], ['head', [0, 1.41, 1.05]], ['chest', [0, 1.25, .2]], ['hips', [0, 1.24, -.5]], ['hoofL', [.14, .05, .4]], ['toeR', [-.14, .05, -.55]]] } };
};
SPEC.waterbuck = buck(false); SPEC.waterbuck_bull = buck(true);

// ------------------------------------------------------------------------------------------------ buffalo: the cattle's body, black, heavier in front, with horns that grow together over the forehead
SPEC.buffalo = () => {
  const s = SPEC.cattle(), skin = '#2b2523', horn = '#57504a'; s.sp = 9; s.coat = { ...s.coat, vary: .35, bump: .6, dry: .86 };
  s.prims = s.prims.flat(9).filter(p => p.color !== '#d8cdb0').map(p => ({ ...p, color: p.color === '#4a3a30' ? '#1a1614' : skin }));
  s.prims.push(ell([0, 1.02, .34], [.29, .37, .32], { color: skin, bone: 'chest', k: .18 }), ell([0, .98, -.12], [.29, .33, .62], { color: skin, bone: 'chest', k: .18 }), ...mirror([ell([.075, 1.375, 1.015], [.085, .050, .075], { color: horn, bone: 'head', k: .02 }), chain([[.12, 1.365, 1.0, .056], [.30, 1.255, .98, .044], [.44, 1.30, .97, .032], [.47, 1.47, .98, .020], [.38, 1.57, 1.0, .008]], { color: horn, bone: 'head', k: .012 }), ell([.21, 1.19, .93], [.12, .045, .05], { color: skin, bone: 'earL', k: .02, rot: [0, .3, .5] })])); s.prims = s.prims.flat(9);
  return s;
};

// ------------------------------------------------------------------------------------------------ Nile crocodile, 3.4 m, on the bank
SPEC.crocodile = () => {
  const skin = '#6b6450', pale = '#a89f80', legs = { fore: [[.24, .26, .62], [.38, .16, .60], [.40, .03, .70]], hind: [[.24, .26, -.42], [.42, .18, -.36], [.42, .03, -.26]] };
  const rig = makeRig({ hips: { at: [0, .25, -.35] }, chest: { at: [0, .25, .25], parent: 'hips' }, neck: { at: [0, .25, .80], parent: 'chest' }, head: { at: [0, .27, 1.02], parent: 'neck' }, jaw: { at: [0, .20, 1.04], parent: 'head' }, foreL: { at: legs.fore[0], parent: 'chest', mirror: true }, hindL: { at: legs.hind[0], parent: 'hips', mirror: true }, tail: { at: [0, .24, -.70], parent: 'hips' }, tail2: { at: [0, .19, -1.35], parent: 'tail' } });
  const f = (o = {}) => ({ color: skin, bone: 'chest', k: .08, ...o });
  const prims = [ell([0, .24, .15], [.30, .17, .68], f()), ell([0, .24, -.45], [.24, .16, .40], f({ bone: 'hips' })), ell([0, .15, .05], [.25, .10, .72], f({ color: pale })), cone([0, .24, .72], .20, [0, .25, 1.02], .155, f({ bone: 'neck', flat: [1.1, .8, 1] })), ell([0, .285, 1.12], [.155, .075, .16], f({ bone: 'head', k: .05 })), chain([[0, .275, 1.20, .115], [0, .245, 1.45, .078], [0, .24, 1.66, .066]], f({ bone: 'head', k: .03, flat: [1.1, .55, 1] })), ell([0, .262, 1.68], [.055, .034, .04], f({ bone: 'head', k: .02 })), chain([[0, .175, 1.10, .110], [0, .135, 1.36, .076], [0, .135, 1.64, .058]], f({ color: pale, bone: 'jaw', k: .012, flat: [1.15, .38, 1] })),
    mirror([ball([.075, .352, 1.10], .036, f({ bone: 'head', k: .025 })), chain([[.20, .26, .62, .09], [.38, .17, .60, .058], [.40, .05, .68, .045]], f({ bone: 'foreL', k: .04 })), ell([.41, .035, .75], [.055, .025, .085], f({ bone: 'foreL', k: .03 })), chain([[.18, .26, -.42, .115], [.42, .19, -.36, .070], [.42, .06, -.28, .050]], f({ bone: 'hindL', k: .05 })), ell([.43, .035, -.21], [.065, .025, .11], f({ bone: 'hindL', k: .03 }))]),
    chain([[0, .24, -.62, .175], [0, .21, -1.0, .125], [0, .19, -1.38, .085]], f({ bone: 'tail', k: .07, flat: [.85, 1.05, 1] })), chain([[0, .19, -1.38, .085], [0, .16, -1.75, .055], [0, .13, -2.10, .018]], f({ bone: 'tail2', k: .03, flat: [.6, 1.3, 1] }))];
  const lie = (b, u, bend) => { b.tail.rotation.y = .28 * bend; b.tail2.rotation.y = .40 * bend + .03 * sin1(u); b.neck.rotation.y = -.10 * bend; };
  return { sp: 9, rig, prims, trunk: [.22, 1, .8], length: 3.6, cells: [.026, .055, .12, .24], px: [120, 44, 14, 1.4], fat: .15, coat: { scale: .30, comb: 1, bump: 2.2, vary: .5, dry: .78, soaked: .2, dark: .45 },
    displace: (x, y, z) => ny_(y, z) * .016 * (sin(z * 62) * sin(x * 44 + 1.57) > .25 ? 1 : 0), // rows of plates along the back
    parts: k => [1, -1].map(s => part(bead([s * .088, .366, 1.118], .014, k ? 5 : 7), '#c9a53a', rig, 'head')),
    clips: { rest: { n: 24, pose: (b, u) => lie(b, u, 1) }, rest2: { n: 24, pose: (b, u) => lie(b, u, -.8) }, gape: { n: 32, pose(b, u) { lie(b, u, .6); b.head.rotation.x = -.30; b.jaw.rotation.x = .42 + .02 * sin1(u); } } }, // the mouth stands open to cool the head
    look: { points: [['head', [0, .33, 1.2]], ['head', [0, .28, 1.65]], ['chest', [0, .42, .2]], ['hips', [0, .40, -.4]], ['tail2', [0, .2, -1.8]]] } };
};
const ny_ = (y, z) => smooth(.26, .36, y) * smooth(1.0, .8, z) * smooth(-1.4, -1.2, z);
