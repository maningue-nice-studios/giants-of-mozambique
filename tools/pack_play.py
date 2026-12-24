"""Makes a copy of docs/ with few files, for places that take only a small number of them: python3 tools/pack_play.py OUTDIR
The hundreds of small tiles, ground scans and sounds go into a handful of packs; a small script in front hands them out as if they were files."""
import json, os, shutil, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../docs'); OUT = os.path.abspath(sys.argv[1])
if os.path.exists(OUT): shutil.rmtree(OUT)
os.makedirs(OUT + '/pack'); index = {}; packs = {}
TYPES = {'webp': 'image/webp', 'json': 'application/json', 'mp3': 'audio/mpeg', 'bin': 'application/octet-stream', 'txt': 'text/plain'}
def group(p):
    if p.startswith('assets/sound/'): return 'sound'
    if p.startswith('assets/ground/'): return 'ground-large' if '1024' in p else 'ground'
    if p.startswith('places/') and '/data/' in p: q = p.split('/'); return q[1] + ('-land' if q[3] in ('c', 'x', 'h', 'f') or len(q) == 4 else '-towns')
SKIP = ('studio.html', 'nature.html', 'scans.html', 'sw.js', '.nojekyll', 'media')
for d, _, F in sorted(os.walk(ROOT)):
    for f in sorted(F):
        p = os.path.relpath(os.path.join(d, f), ROOT)
        if p.split('/')[0] in SKIP or f in SKIP: continue
        if p.endswith('.md') or p.endswith('.txt'): os.makedirs(os.path.dirname(os.path.join(OUT, p)), exist_ok=True); shutil.copy(os.path.join(d, f), os.path.join(OUT, p)); continue
        b = open(os.path.join(d, f), 'rb').read(); g = group(p)
        if g is None: os.makedirs(os.path.dirname(os.path.join(OUT, p)), exist_ok=True); open(os.path.join(OUT, p), 'wb').write(b); continue
        k = packs.setdefault(g, bytearray(b'TOFO PACK FILE 1')); index[p] = [g, len(k), len(b), TYPES[f.rsplit('.', 1)[1]]]; k += b
for g, b in packs.items(): open(f'{OUT}/pack/{g}.bin', 'wb').write(b)
open(OUT + '/pack/index.json', 'w').write('{' + ',\n'.join(json.dumps(k) + ':' + json.dumps(v, separators=(',', ':')) for k, v in index.items()) + '}')
SHIM = '''(function start(base) { // hands out the files that lie in the packs
  const real = self.fetch.bind(self), packs = new Map(); let index;
  const pack = g => { if (!packs.has(g)) packs.set(g, real(base + 'pack/' + g + '.bin').then(r => { if (!r.ok) throw new TypeError('Failed to fetch ' + g); return r.arrayBuffer(); }).catch(e => { packs.delete(g); throw e; })); return packs.get(g); };
  self.fetch = async (url, o) => { const u = String(url?.url || url); if (!u.startsWith(base)) return real(url, o); const p = u.slice(base.length).split('?')[0]; if (!/^(places\\/\\w+\\/data|assets)\\//.test(p)) return real(url, o);
    index ??= real(base + 'pack/index.json').then(r => r.json()); const e = (await index)[p]; if (!e) return real(url, o); const b = await pack(e[0]); return new Response(b.slice(e[1], e[1] + e[2]), { headers: { 'content-type': e[3] } }); };
  self.PACKS = '(' + start + ')(' + JSON.stringify(base) + ');\\n'; // workers made from text start with the same lines
})(new URL('../', document.currentScript.src).href);
'''
open(OUT + '/pack/pack.js', 'w').write(SHIM)
def edit(p, a, b):
    s = open(OUT + '/' + p).read(); assert s.count(a) == 1, (p, a, s.count(a)); open(OUT + '/' + p, 'w').write(s.replace(a, b))
edit('index.html', '<script type="importmap">', '<script src="pack/pack.js"></script>\n<script type="importmap">')
T = '<title>Giants of Mozambique</title>'
edit('index.html', T, T + '\n<meta name="claude:search" content="Giants of Mozambique, a wildlife photography game in Portuguese and English that runs in the browser. You ride in a small aeroplane along the real coast of Mozambique, over Vilankulo and the Bazaruto islands or over Tofo, and photograph dugongs, whale sharks, manta rays, turtles, dolphins, flamingos and dhows with a long lens, filling a notebook. A 3D flight and photo safari game in the manner of Cape of Good Shots.">')
edit('js/scenery/scatter.js', 'new Blob([`${decode}', "new Blob([self.PACKS || '', `${decode}")
edit('js/world/scans.js', 'new Blob([`${unpack}', "new Blob([self.PACKS || '', `${unpack}")
shutil.copy(os.path.join(ROOT, '../LICENSE'), OUT + '/LICENSE.txt')
os.rename(OUT + '/lib/three/LICENSE', OUT + '/lib/three/LICENSE.txt')
n = sum(len(f) for _, _, f in os.walk(OUT)); print(n, 'files', {g: len(b) for g, b in packs.items()})
