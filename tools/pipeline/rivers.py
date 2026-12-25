# Rivers that the map only knows as a line: the water of the satellite picture itself, muddy or clear, added to the water of the map. Run after overture.py. Safe to run twice.
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from s2lib import *
from scipy import ndimage as ni
import pickle, rasterio.features as rf, shapely
from rasterio.transform import Affine
from shapely.geometry import shape,box
from shapely.ops import unary_union
RES=10; o=pickle.load(open('out/osm.pkl','rb')); o['water']=list(o.setdefault('water_of_the_map',o['water'])); P=[]
for x0,z0,x1,z1 in D.RIVERS:
    W,H=(x1-x0)//RES,(z1-z0)//RES; r=np.nan_to_num(s2(x0,z0,W,H,RES),nan=.5); g,n=r[...,1],r[...,3]
    m=(n<1.12*g)&(n<.17)&(g>.04)                       # water is darker in the infrared than in the green; a shadow is dark in both
    m=ni.binary_opening(ni.binary_closing(m,iterations=2),iterations=1); q,k=ni.label(m,np.ones((3,3))); big=np.bincount(q.ravel())>=getattr(D,'RIVER_MIN',40000)//RES**2; big[0]=False; m=big[q]
    P+=[shape(s) for s,v in rf.shapes(m.astype('u1'),m,transform=Affine(RES,0,x0,0,RES,z0)) if v]
U=unary_union(P).buffer(6).buffer(-4).simplify(3); n=0
old=[w for w in o['water'] if w[0]=='river']; poly=lambda w:[shapely.Polygon(q,[h for h in w[3] if len(h)>3]).buffer(0) for q in w[2] if len(q)>3]
U=unary_union([U]+[p for w in old for p in poly(w)]).difference(unary_union([p for w in o['water'] if w[0]!='river' and not w[0].startswith('wetland') for p in poly(w)]))
o['water']=[w for w in o['water'] if w[0]!='river']
# a river falls all the way, and each piece of water gets one level: it is cut every 400 m
S=400; T=shapely.STRtree(list(getattr(U,'geoms',[U]))); a,b,c,d=U.bounds
for i in range(int(a//S),int(c//S)+1):
    for j in range(int(b//S),int(d//S)+1):
        t=box(i*S,j*S,i*S+S,j*S+S)
        for g in T.query(t,'intersects'):
            q=T.geometries[g].intersection(t)
            for p in getattr(q,'geoms',[q]):
                if p.geom_type=='Polygon' and p.area>300: o['water'].append(('river','piece',[list(p.exterior.coords)],[list(h.coords) for h in p.interiors])); n+=1
pickle.dump(o,open('out/osm.pkl','wb')); print('rivers:',n,'pieces,',round(U.area/1e4),'ha')
