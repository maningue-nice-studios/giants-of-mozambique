# Land is everything the ocean is not
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from common import *
from shapely.geometry import box
import shapely
from shapely.ops import unary_union
import rasterio.features, rasterio.transform
from scipy import ndimage as ni
o=pickle.load(open('out/osm.pkl','rb')); sea=unary_union([g.buffer(.5) for g in o['ocean']]+[box(min(FX+FW,max(g.bounds[2] for g in o['ocean'])-50),FZ-9,FX+FW+9,FZ+FH+9)]); print('sea bounds',sea.bounds)
L=box(FX,FZ,FX+FW,FZ+FH).difference(sea)
if D.BANKS: # sand that lies dry at low water: bright in the near infrared, where water is black. From the satellite picture itself, 10 m at a time
    from s2lib import s2; import rasterio.features as rf; W,H=(X1-X0)//10,(Z1-Z0)//10
    c=np.concatenate([s2(X0,Z0+k*10,W,min(1024,H-k),10,('B03','B08')) for k in range(0,H,1024)]); g,n=c[...,0],c[...,1]; dry=ni.gaussian_filter(((n>.095)&(n>g*.75)).astype('f4'),1.)>.5
    dry=ni.binary_opening(dry,iterations=2); lab,k=ni.label(dry); size=np.bincount(lab.ravel()); dry&=size[lab]>60; print('dry share',dry.mean())
    B=[shapely.geometry.shape(q).buffer(6).buffer(-6).simplify(5) for q,v in rf.shapes(dry.astype('u1'),mask=dry,transform=rasterio.transform.Affine(10,0,X0,0,10,Z0))]; banks=unary_union(B).intersection(sea); pickle.dump([p for p in getattr(banks,'geoms',[banks]) if p.geom_type=='Polygon' and p.area>4000],open('out/banks.pkl','wb')); print('banks km2',banks.area/1e6); L=unary_union([L,banks.buffer(1)])
land=[p for p in L.geoms if p.area>30]; print('land',len(land),sum(p.area for p in land)/1e6); land=[p.simplify(.4) for p in land]; pickle.dump(land,open('out/land.pkl','wb'))
r=32; W=(X1-X0)//r;H=(Z1-Z0)//r
m=rasterio.features.rasterize([(p,1) for p in land],out_shape=(H,W),transform=rasterio.transform.Affine(r,0,X0,0,r,Z0),dtype='uint8')
s=ni.distance_transform_edt(m)*r-ni.distance_transform_edt(1-m)*r; np.save('out/sdf32.npy',s.astype('f4')); print(m.mean())
from PIL import Image; Image.fromarray((m*255)[::2,::2]).save('shots/land.png')
