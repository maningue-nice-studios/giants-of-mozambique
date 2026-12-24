# The tarred roads near the line, for cars: docs/data/m/index.bin
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from common import *
import gzip,json
from shapely.geometry import LineString
from shapely.ops import linemerge
o=pickle.load(open('out/osm.pkl','rb')); L=np.load('out/loop.npy')[::3,:2]; R=[]
by={}
for k,s,n,_,p in o['road']:
    if k in('trunk','primary','secondary','tertiary') and s!='unpaved': by.setdefault(k,[]).append(LineString(p))
for k,v in by.items():
    m=linemerge(v)
    for g in getattr(m,'geoms',[m]):
        q=np.array(g.simplify(1.).coords)
        if g.length<700 or min(np.hypot(*(L-a).T).min() for a in q)>2500: continue
        q=q.round().astype(int); R.append([3]+q[0].tolist()+np.diff(q,axis=0).ravel().tolist())
os.makedirs(OUT+'/m',exist_ok=True); open(OUT+'/m/index.bin','wb').write(gzip.compress(json.dumps(dict(tiles=[],roads=R,vines=[]),separators=(',',':')).encode(),9)); print(len(R))
