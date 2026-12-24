"""Puts the coconut palm of palm_bake.html into the plant pictures of docs/assets/nature, in the place of the gum tree.
  python palm.py RAW_DIR     RAW_DIR holds baked_palm.bin and baked_palm.json, made with bakePlant([], 256) on the page (serve the repository on localhost:8777)"""
import sys, json, numpy as np
from PIL import Image
from nature import OUT, load, lin, grow, half
from scipy.ndimage import gaussian_filter as G
def main(raw):
    f = OUT + '/nature.json'; j = json.load(open(f)); at = j['plants'].get('gum') or j['plants']['palm']; F = 256; m, c, b = load(raw, 'palm'); C = np.zeros((1024, 2048, 4), np.float32); N = np.zeros((512, 1024, 4), np.float32); tot = np.zeros(3); w = 0
    lum = (lin(c[..., :3].astype(np.float32)) * (c[..., 3:] / 255.) * [.3, .55, .15]).sum() / (c[..., 3] / 255.).sum(); even = .075 * (lum / .075) ** .45 / lum
    for r in range(4):
        for k in range(8):
            s = np.s_[r * F:r * F + F, k * F:k * F + F]; cf, bf = c[s].astype(np.float32), b[s].astype(np.float32); a = cf[..., 3] / 255; ms = a > .02; bl = lambda x, q: G(x * a, q) / (G(a, q) + 1e-3); ao = bf[..., 3] / 255
            fine = np.clip((ao + .06) / (bl(ao, F / 32) + .06), .22, 2.) ** 1.1; L = lin(cf[..., :3]) * even * fine[..., None]; Lb = bl(L[..., 1], 1.6) + 1e-3; L = L * np.clip(L[..., 1] / Lb, .3, 3)[..., None] ** .6; g = (L * [.3, .55, .15]).sum(-1, keepdims=True); L = L * .85 + g * np.array([1.0, 1.02, .86]) * .15; tot += (L * a[..., None]).sum((0, 1)); w += a.sum()
            C[s] = np.dstack([grow(255 * np.clip(L, 0, 1) ** (1 / 2.2), ms), a * 255]); bf[..., 2] = 255 * bl(bf[..., 2] / 255, F / 50); hb, ha = half(bf, a); g = grow(hb, ha > .02); g[..., 3] = np.maximum(g[..., 3], 8); N[r * 128:r * 128 + 128, k * 128:k * 128 + 128] = g
    h, ha = half(C[..., :3], C[..., 3]); H = np.dstack([h, ha]); hn = N.reshape(256, 2, 512, 2, 4).mean((1, 3)); X, Y = at['frame'][0], at['frame'][1]; x, y = at['small'][0], at['small'][1]
    for name, a, u, v, q, aq in (('trees-2', C, X * 4096, Y * 4096, 44, 45), ('trees-n-2', N, X * 2048, Y * 2048, 44, 30), ('trees-1', H, x * 4096, y * 4096, 54, 50), ('trees-n-1', hn, x * 2048, y * 2048, 60, 40)):
        im = np.array(Image.open(f'{OUT}/{name}.webp').convert('RGBA')); u, v = int(u), int(v); im[v:v + a.shape[0], u:u + a.shape[1]] = np.clip(a + .5, 0, 255); Image.fromarray(im).save(f'{OUT}/{name}.webp', quality=q, alpha_quality=aq, method=5, exact=True); print(name, im.shape)
    j['plants'] = {('palm' if k == 'gum' else k): v for k, v in j['plants'].items()}; j['plants']['palm'] = dict(frame=at['frame'], small=at['small'], R=round(m['R'], 4), width=round(m['w'], 3), height=round(m['h'], 3), mean=[round(float(q), 4) for q in tot / w]); json.dump(j, open(f, 'w'), separators=(',', ':')); print(j['plants']['palm'])
if __name__ == '__main__': main(sys.argv[1])
