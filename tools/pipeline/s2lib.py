from common import *
import rasterio, glob
from rasterio.enums import Resampling as RS
from rasterio.windows import from_bounds
_d={}
def _open(k,b):
    if (k,b) not in _d: _d[k,b]=rasterio.open(f'raw/s2/{k}_{b}.tif')
    return _d[k,b]
_m={}
def _match(k,n): # a neighbouring tile of the same pass, worked out with another guess at the haze: brought to the first tile's values through the strip they share
    f=f'out/match_{k}_{n}.npy'
    if (k,n) not in _m:
        if not os.path.exists(f):
            p,q=_open(D.S2[0],n),_open(k,n); l,r_=max(p.bounds.left,q.bounds.left),min(p.bounds.right,q.bounds.right); e=9000 if r_-l>40000 else 60; B=(l+e,max(p.bounds.bottom,q.bounds.bottom)+60,r_-e,min(p.bounds.top,q.bounds.top)-60); r=lambda d:d.read(1,window=from_bounds(*B,d.transform),out_shape=(int((B[3]-B[1])/20),int((B[2]-B[0])/20))).astype('f4')
            y,x=r(p),r(q); ok=(x>0)&(y>0); x,y=x[ok],y[ok]; e=np.r_[0,2,np.geomspace(10,9000,40)]; X,Y=[],[]
            for u,v in zip(e,e[1:]):
                m=(x>=u)&(x<v)
                if m.sum()>300: X.append(np.median(x[m])); Y.append(np.median(y[m]))
            X.append(16000.); Y.append(Y[-1]+(16000-X[-2])*.88); np.save(f,np.array([X,np.maximum.accumulate(Y)]))
        _m[k,n]=np.load(f)
    return _m[k,n]
def s2(x0,z0,W,H,res,bands=('B04','B03','B02','B08')):
    """reflectance cube H x W x bands at res metres; nan where no data. Where two tiles overlap, one fades into the other"""
    out=np.zeros((H,W,len(bands)),'f4'); wt=np.zeros((H,W),'f4'); L,T_,R,B=E0+x0,N0-z0,E0+x0+W*res,N0-z0-H*res; Y=T_-(np.arange(H)+.5)*res
    X=L+(np.arange(W)+.5)*res; late=getattr(D,'LATER',())
    for k in D.S2:   # the picture tiles of this place: see its file in places/. Those in LATER only fill what the others leave empty
        d=_open(k,bands[0]); b=d.bounds
        if b.right<=L or b.left>=R or b.top<=B or b.bottom>=T_: continue
        cube=[]
        for n in bands:
            d=_open(k,n); cube.append(d.read(1,window=from_bounds(L,B,R,T_,d.transform),out_shape=(H,W),boundless=True,fill_value=0,resampling=RS.average if res>12 else RS.bilinear if res<4 else RS.cubic,masked=False).astype('f4'))
        ok=(cube[0]>.5)&(cube[1]>.5); f=np.where(ok,(np.clip(np.minimum(b.top-Y,Y-b.bottom)/9000,.001,1)[:,None]*np.clip(np.minimum(X-b.left,b.right-X)/9000,.001,1)[None] if len(D.S2)>1 else 1.)*(1e-5 if k in late else 1.),0).astype('f4')
        for i,n in enumerate(bands): out[...,i]+=(cube[i] if k==D.S2[0] else np.interp(cube[i],*_match(k,n)).astype('f4'))*f*1e-4
        wt+=f
    return np.where(wt[...,None]>0,out/np.maximum(wt,1e-12)[...,None],np.nan).astype('f4')
def lin2srgb(c): c=np.clip(c,0,1); return np.where(c<.0031308,c*12.92,1.055*c**(1/2.4)-.055)
def srgb2lin(c): return np.where(c<.04045,c/12.92,((c+.055)/1.055)**2.4)
GAIN=2.0
def look(r):   # reflectance -> picture value (linear): brighter than nature, bright sand keeps its texture
    c=r[...,:3]*GAIN*np.array([1.0,1.0,1.02],'f4'); l=c.mean(-1,keepdims=True); c=l+(c-l)*1.18; c=np.maximum(c,.002); return np.where(c>.5,.5+.42*(1-np.exp(-(c-.5)/.42)),c)

def green(r):  # the picture is from May; the flight is in the December rains, when everything that grows is greener
    if getattr(D,'COPPER',False): return look(r) # a dry season kept as it is
    n=(r[...,3]-r[...,0])/(r[...,3]+r[...,0]+.02); k=np.clip((n-.2)/.4,0,1)[...,None]; return look(r)*(1+k*np.array([-.30,.06,-.22],'f4'))
