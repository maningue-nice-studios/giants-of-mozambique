# Land is everything the ocean is not
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from common import *
from shapely.geometry import box
from shapely.ops import unary_union
import rasterio.features, rasterio.transform
from scipy import ndimage as ni
o=pickle.load(open('out/osm.pkl','rb')); sea=unary_union([g.buffer(.5) for g in o['ocean']]+[box(w(-24.05,35.95)[0],FZ-9,FX+FW+9,FZ+FH+9)]); print('sea bounds',sea.bounds)
L=box(FX,FZ,FX+FW,FZ+FH).difference(sea)
land=[p for p in L.geoms if p.area>30]; print('land',len(land),sum(p.area for p in land)/1e6); land=[p.simplify(.4) for p in land]; pickle.dump(land,open('out/land.pkl','wb'))
r=32; W=(X1-X0)//r;H=(Z1-Z0)//r
m=rasterio.features.rasterize([(p,1) for p in land],out_shape=(H,W),transform=rasterio.transform.Affine(r,0,X0,0,r,Z0),dtype='uint8')
s=ni.distance_transform_edt(m)*r-ni.distance_transform_edt(1-m)*r; np.save('out/sdf32.npy',s.astype('f4')); print(m.mean())
from PIL import Image; Image.fromarray((m*255)[::2,::2]).save('shots/land.png')
