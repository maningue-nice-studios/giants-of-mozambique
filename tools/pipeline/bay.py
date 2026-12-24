"""Marks the bay of Inhambane as sheltered water in docs/data/x and farx.webp (green channel over water: 0 lagoon, 1 open ocean). Safe to run twice."""
import glob, json, os, sys
import numpy as np, scipy.ndimage as ni
from PIL import Image
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../docs/data'); F = json.load(open(OUT + '/index.json'))['far']; X0, Z0 = F['x0'], F['z0']
FX = np.asarray(Image.open(OUT + '/farx.webp').convert('RGB')); M = FX.shape[0]; P = (F['w'] - 1) * F['step'] / M
sm = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1))
cut = int((-7500 - Z0) / P); wet = FX[..., 0] < 128; wet[:cut] = False; lab, _ = ni.label(wet); sea = lab == lab[int((0 - Z0) / P), int((15000 - X0) / P)]
near = ni.distance_transform_edt(~wet, return_distances=False, return_indices=True); SOUTH = ni.gaussian_filter(sea[near[0], near[1]].astype('f4'), 2)  # south of Barra: on the ocean's side of the land, or the bay's
def shelter(x, z):  # the peninsula from Tofinho to Barra shuts off the ocean; the mouth of the bay lies to its north-west
    south = ni.map_coordinates(SOUTH, [(z - Z0) / P - .5, (x - X0) / P - .5], order=1, mode='nearest'); north = np.maximum(sm(500, 5000, x), sm(-9500, -17000, z)); t = sm(-7100, -7900, z)
    return .06 + .94 * (south * (1 - t) + north * t)
def mark(a, x, z): w = a[..., 0] < 128; g = np.minimum(a[..., 1], (shelter(x, z) * 255 / 8).round() * 8); a[..., 1] = np.where(w, g, a[..., 1]).clip(0, 255).astype('u1'); return a
if __name__ == '__main__':
    for p in sorted(glob.glob(OUT + '/x/*.webp')):
        i, j = map(int, os.path.basename(p)[:-5].split('_')); a = np.asarray(Image.open(p).convert('RGB')).copy(); n = a.shape[0]; v = (np.arange(n) + .5) * 4096 / n; x, z = np.meshgrid(i * 4096 + v, j * 4096 + v)
        Image.fromarray(mark(a, x, z)).save(p, lossless=True, method=4)
    v = (np.arange(M) + .5) * P; x, z = np.meshgrid(X0 + v, Z0 + v); a = mark(FX.copy(), x, z); Image.fromarray(a).save(OUT + '/farx.webp', lossless=True, method=4)
    c = int((0 - X0) / P); Image.fromarray(a[c - 500:c + 500, c - 500:c + 500]).save('/root/w/farx_view.png') if len(sys.argv) > 1 else None
