from common import *
import rasterio
from scipy import ndimage as ni
_a=None
def _load():
    global _a
    if _a is None:
        f=lambda a,o:rasterio.open(f'raw/dem/{o}{a}.tif').read(1) if os.path.exists(f'raw/dem/{o}{a}.tif') else np.zeros((3600,3600),'f4')
        _a=np.vstack([np.hstack([f(a,o) for o in D.DEM[1]]) for a in D.DEM[0]]).astype('f4')
    return _a
def dem(x,z,order=1):   # Copernicus GLO-30: 1 arc second, the tile named S23 reaches from 23 S up to 22 S
    A=_load(); x=np.asarray(x,'f8');z=np.asarray(z,'f8'); lo,la=TI.transform(x.ravel()+E0,N0-z.ravel()); lo=np.array(lo);la=np.array(la)
    c=(lo-int(D.DEM[1][0][1:])+.5/3600)*3600-.5; r=(1-int(D.DEM[0][0][1:])+.5/3600-la)*3600-.5
    h=ni.map_coordinates(A,[r,c],order=order,mode='nearest',prefilter=False).reshape(x.shape); k=getattr(D,'DATUM',0) # a lake in place of the sea: heights are counted from its water
    return np.maximum(h-k,level(x,z)+.6) if k else h
def level(x,z): return D.level(x,z) if hasattr(D,'level') else 0. # how high the water stands: 0, but below a dam it is the river that counts
