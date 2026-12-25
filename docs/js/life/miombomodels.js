// The game of the miombo woods: sable antelope, the wildebeest of Niassa, wild dogs, and the eland of Chimanimani. The antelopes are cut from the waterbuck and the dog from the lioness of gamemodels.js: other colours, other horns, other proportions.
// Metres, +z forwards, feet at y = 0.
import * as THREE from 'three';
import { clamp, smooth, noise2 } from '../shared.js';
import { cone, ball, ell, chain, mirror } from './shorekit.js';
import { SPEC } from './shoremodels.js';
import './gamemodels.js';
const hex = h => new THREE.Color(h), mix = (c, h, k) => c.lerp(h, clamp(k)), dye = (s, map) => { s.prims = s.prims.flat(9).map(p => map[p.color] ? { ...p, color: map[p.color] } : p); return s; };
const FUR = '#77675a', LEG = '#4a3f38'; // the coat and the lower legs of the waterbuck

// ------------------------------------------------------------------------------------------------ sable: the bulls black, the cows chestnut, both with a white belly, a striped face and horns like sabres
const sable = bull => () => {
  const coat = bull ? '#241a17' : '#4c2d1d', s = dye(SPEC.waterbuck(), { [FUR]: coat, [LEG]: bull ? '#1f1714' : '#3a241a' }), W = hex('#e6dfd0'), M = hex('#17110f'), n = bull ? 1 : .72, horn = '#2b2521';
  s.prims.push(mirror([chain([[.040, 1.60, .84, .032 * (.8 + .2 * n)], [.055, 1.60 + .26 * n, .80, .030 * (.8 + .2 * n)], [.075, 1.60 + .46 * n, .80 - .20 * n, .025], [.09, 1.60 + .52 * n, .80 - .46 * n, .016], [.10, 1.60 + .44 * n, .80 - .70 * n, .006]], { color: horn, bone: 'head', k: .012 })]),
    chain([[0, 1.28, .40, .05], [0, 1.44, .56, .06], [0, 1.60, .74, .035]], { color: '#17110f', bones: ['neck', 'neck', 'neck2'], k: .05 })); s.prims = s.prims.flat(9);
  s.coat = { ...s.coat, comb: 1.8, bump: .6, dry: .72 }; s.length = 2.1;
  s.paint = (c, x, y, z, nx, ny, nz) => { if (c.r > .6) return; if (y > .60 && y < .92 && z < .30 && z > -.62 && ny < -.25) mix(c, W, smooth(-.25, -.5, ny)); // the belly
    if (z < -.62 && nz < -.3 && y > .8 && y < 1.12 && Math.abs(x) < .11) mix(c, W, .9); if (z > .86 && y > 1.36) { const a = Math.abs(x); if (a > .030 && a < .062 && y < 1.60) mix(c, W, .95); else if (a <= .030) mix(c, M, .8); if (y < 1.42 && ny < -.1) mix(c, W, .9); } }; // the face: white, black, white
  return s;
};
SPEC.sable = sable(false); SPEC.sable_bull = sable(true);

// ------------------------------------------------------------------------------------------------ wildebeest of Niassa: high in the shoulder, dark bands, a white bar over the nose, a black tail to the heels
SPEC.wildebeest = () => {
  const s = dye(SPEC.waterbuck(), { [FUR]: '#6b5646', [LEG]: '#8a6a4c' }), black = '#1a1614', W = hex('#ded6c6'), B = hex('#2a221d'); s.length = 2.05;
  s.prims.push(ell([0, 1.18, .26], [.15, .16, .30], { color: '#6b5646', bone: 'chest', k: .14 }), cone([0, 1.52, .90], .082, [0, 1.36, 1.12], .062, { color: '#3a2f29', bone: 'head', k: .04 }),
    chain([[0, 1.36, .24, .035], [0, 1.44, .48, .05], [0, 1.56, .72, .04]], { color: black, bones: ['chest', 'neck', 'neck2'], k: .04 }), chain([[0, 1.10, .74, .05], [0, 1.22, .82, .06], [0, 1.36, .94, .035]], { color: '#8d8272', bones: ['neck', 'neck2', 'head'], k: .05 }), // the mane and the beard
    chain([[0, .84, -.80, .045], [0, .60, -.80, .055], [0, .36, -.78, .02]], { color: black, bone: 'tail', k: .03 }),
    mirror([chain([[.05, 1.60, .83, .036], [.17, 1.585, .85, .036], [.27, 1.64, .86, .026], [.29, 1.76, .85, .016], [.24, 1.85, .84, .006]], { color: '#2b2521', bone: 'head', k: .012 })])); s.prims = s.prims.flat(9);
  s.coat = { ...s.coat, comb: 1.8, bump: .6 };
  s.paint = (c, x, y, z, nx, ny) => { if (c.r > .6 || c.r < .012) return; if (z > -.1 && z < .62 && y > .85 && y < 1.4) mix(c, B, .55 * smooth(.35, .75, Math.sin(z * 46 + noise2(y * 9, z * 5) * 2.4) * .5 + .5) * smooth(-.1, .12, z)); if (z > .98 && z < 1.035 && y > 1.40 && ny > .1) mix(c, W, .9); };
  return s;
};

// ------------------------------------------------------------------------------------------------ wild dogs: long legs, round ears, a white brush of a tail. No two have the same patches: those are painted in shorekit.js
SPEC.wild_dog = () => {
  const s = dye(SPEC.lioness(), { '#a78a62': '#7d5f3c', '#d8c29a': '#8a6c48', '#3a2a1c': '#17120f' }), dark = '#17120f'; s.sp = 10; s.length = 1.9;
  s.prims.push(mirror([ell([.118, 1.175, .675], [.078, .105, .026], { color: dark, bone: 'head', k: .02, rot: [0, .35, -.25] })]), chain([[0, .52, -.96, .045], [0, .30, -.99, .070], [0, .12, -.92, .030]], { color: '#e8e2d4', bone: 'tail2', k: .03 }), cone([0, .985, .90], .055, [0, .955, 1.03], .040, { color: dark, bone: 'head', k: .03 })); s.prims = s.prims.flat(9);
  s.paint = null; return s;
};

// ------------------------------------------------------------------------------------------------ eland: the largest of the antelopes, built like an ox: tawny, a deep dewlap, a hump, straight horns with a twist, thin white lines over the back
SPEC.eland = () => {
  const s = dye(SPEC.waterbuck(), { [FUR]: '#9c7850', [LEG]: '#a5825a' }), W = hex('#e9e0cc'), M = hex('#3a2a1c'), horn = '#4a3d30'; s.length = 2.35;
  s.prims.push(ell([0, 1.22, .28], [.14, .13, .26], { color: '#9c7850', bone: 'chest', k: .14 }), ell([0, .86, -.05], [.27, .20, .46], { color: '#a5835c', bone: 'chest', k: .16 }),
    chain([[0, 1.28, .84, .035], [0, 1.12, .78, .055], [0, .94, .62, .070], [0, .84, .46, .045]], { color: '#947049', bones: ['neck2', 'neck', 'chest', 'chest'], k: .07 }), // the dewlap
    mirror([chain([[.045, 1.60, .84, .032], [.065, 1.74, .76, .029], [.085, 1.88, .66, .023], [.105, 2.02, .55, .013], [.115, 2.10, .49, .005]], { color: horn, bone: 'head', k: .012 })]),
    chain([[0, .84, -.80, .025], [0, .60, -.80, .025], [0, .44, -.79, .05], [0, .32, -.78, .015]], { color: '#1a1512', bone: 'tail', k: .02 })); s.prims = s.prims.flat(9);
  s.coat = { ...s.coat, comb: 1.8, bump: .5, dry: .8 };
  s.paint = (c, x, y, z, nx, ny) => { if (c.r > .75 || c.r < .012) return; if (z > -.55 && z < .30 && y > .92) mix(c, W, .3 * smooth(.90, .985, Math.sin(z * 30 + noise2(y * 3, z * 2) * .9) * .5 + .5) * smooth(.92, 1.0, y)); if (y > 1.27 && z < .5 && Math.abs(x) < .035) mix(c, M, .7); if (z > .92 && y > 1.52 && Math.abs(x) < .05) mix(c, M, .6); };
  return s;
};
