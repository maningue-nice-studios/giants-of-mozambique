# 8 m heights and objects for each 1024 m tile near the coast; the far sheet; the index
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import cells as C; from cells import *
S1=1024
B=osm['build']; BANK=pickle.load(open('out/banks.pkl','rb')) if os.path.exists('out/banks.pkl') else []; BKT=STRtree(BANK); BC=np.array([np.mean(b[4],0) for b in B]); 
from collections import defaultdict
import shapely
BY=defaultdict(list)
WET=shapely.STRtree([shapely.Polygon(r).buffer(0) for k,n,rs,hs in osm['water'] if n=='piece' for r in rs]) if hasattr(D,'RIVERS') else None # a river moves: a house of an older picture that would stand in the water of today is left out
for n,(x,z) in enumerate(BC):
    if WET is None or not len(WET.query(shapely.Point(x,z),'intersects')): BY[int(x//S1),int(z//S1)].append(n)
RD=[r for r in osm['road'] if r[0] in('motorway','trunk','primary','secondary','tertiary','unclassified','residential','service','track','living_street')]
def rect(p):
    q=Polygon(p)
    if not q.is_valid or q.area<12: return None
    r=q.minimum_rotated_rectangle; c=list(r.exterior.coords)[:4]; return q,r,c
def fine(a):
    i,j=a; x0,z0=i*S1,j*S1; P=64; land,lake,dry,sd,X,Z,N=masks(x0,z0,512,2,P); v=np.arange(129)*8.; gx,gz=np.meshgrid(x0+v,z0+v); lv=level(gx,gz); h=dem(gx,gz)-lv
    c=((v/2)+P).astype(int); s=sd[np.ix_(c,c)]; ds=(ni.distance_transform_edt(land)*2 if (land<1).any() else np.full(land.shape,9e3))[np.ix_(c,c)]; s0=s; s=np.where(ds<400,np.where(land[np.ix_(c,c)]>0,ds,s),900.); L=land[np.ix_(c,c)]; K=lake[np.ix_(c,c)]
    from PIL import Image as I
    A=I.open(f'{OUT}/x/{x0//S0}_{z0//S0}.webp').convert('RGB') if os.path.exists(f'{OUT}/x/{x0//S0}_{z0//S0}.webp') else None
    if A is not None:
        q=np.asarray(A).astype('f4'); f=q.shape[0]/S0; u=np.clip(((x0+v)-(x0//S0)*S0)*f-.5,0,q.shape[1]-1); w_=np.clip(((z0+v)-(z0//S0)*S0)*f-.5,0,q.shape[0]-1); uu,ww=np.meshgrid(u,w_); sand=ni.map_coordinates(q[...,1],[ww,uu],order=1)/255; rock=ni.map_coordinates(q[...,2],[ww,uu],order=1)/255
    else: sand=rock=np.zeros_like(h)
    r=np.random.default_rng((i+500)*7919+j+500); rough=ni.gaussian_filter(r.normal(size=h.shape),.7)*2.2+ni.gaussian_filter(r.normal(size=h.shape),2)*5
    cliff=np.maximum(h,1.2+2.2*sm(0,30,s))*sm(-2,16,s)+rough*rock*sm(0,14,s)*sm(90,40,s)*.8; beach=np.minimum(np.maximum(h,.4),.25+s*.055); b=sand*sm(130,70,s)
    h=np.where(L>0,np.maximum(cliff*(1-b)+beach*b,.25),0); _lh=lakeh(x0,z0,129,8.); h=np.where((K>0)&(L>0),np.where(_lh>=0,_lh-lv,(dem(gx,gz)-lv).clip(0)),h); q_=ni.maximum_filter(_lh,5); h=np.where((K<1)&(L>0)&(q_>=0)&(q_<7),np.maximum(h,q_+.15),h)
    if BANK: # a bank at low water is flat and barely dry, with long low swells of sand
        k=ras(BKT,BANK,X,Z,N,2)[np.ix_(c,c)]>0; h=np.where(k,.22+.38*sm(0,70,s)+.12*np.sin(gx/37.+np.sin(gz/61.))*sm(10,60,s),h)
    h=h+lv
    open(f'{OUT}/f/{i}_{j}.bin','wb').write(gzip.compress(np.diff(np.r_[0,(h*10).round().astype('i4').ravel()]).astype('i2').tobytes(),9))
    out=[]
    for n in BY.get((i,j),[]):
        k,lv,ht,nm,p=B[n]; q=rect(p)
        if not q: continue
        q,rr,c=q
        try: l=float(lv)
        except: l=0
        try: H=float(str(ht).replace('m',''))
        except: H=0
        if H>150: H=0   # a slip of the keyboard, not a house
        if not H and not l and hasattr(D,'floors'): l=D.floors(*BC[n],q.area,(n*2654435761%4294967296)/4294967296)
        simple=q.area/rr.area>.78; pts=c if simple else [tuple(t) for t in q.simplify(.7).exterior.coords[:-1]]
        if len(pts)>24: pts=[tuple(t) for t in q.simplify(2).exterior.coords[:-1]][:40]
        hh=H or (l*3 if l else (3 if q.area<170 else 4.2 if q.area<420 else 6)); code={'church':3,'hotel':2,'apartments':2,'industrial':1,'warehouse':1,'retail':1,'commercial':1}.get(k,0)
        out.append([code,round(hh*10)]+[round(t*10) for a_ in pts for t in(a_[0]-x0,a_[1]-z0)])
    if out: open(f'{OUT}/o/{i}_{j}.bin','wb').write(gzip.compress(json.dumps(out,separators=(',',':')).encode(),9))
    return f'{i}_{j}',len(out)
def fineset():
    s=np.load('out/sdf32.npy'); L=np.load('out/loop.npy')[:,:2][::3]; o=[]
    for j in range(Z0//S1,Z1//S1):
        for i in range(X0//S1,X1//S1):
            x,z=i*S1,j*S1; a=s[(z-Z0)//32:(z-Z0)//32+32,(x-X0)//32:(x-X0)//32+32]; d=np.hypot(*(L-[x+512,z+512]).T).min()
            if a.size and d<2600 and a.max()>-60 and a.min()<900: o.append((i,j))
            elif a.size and d<1500 and a.max()>-60: o.append((i,j))
    return o
def far():
    st=512; wN,hN=FW//st+1,FH//st+1; gx,gz=np.meshgrid(FX+np.arange(wN)*st,FZ+np.arange(hN)*st); W,H=FW//64,FH//64
    land=rf.rasterize([(p,1) for p in LAND],out_shape=(H,W),transform=Affine(64,0,FX,0,64,FZ),dtype='uint8'); D=np.load('out/h64.npy')
    h=ni.maximum_filter(D,3)*.5+D*.5; ii=np.minimum((gz-FZ)//64,H-1).astype(int),np.minimum((gx-FX)//64,W-1).astype(int); h=np.where(land[ii]>0,np.maximum(h[ii],1),0); HZl=np.load('out/hz64.npy',mmap_mode='r'); hz=[np.clip(HZl[q][ii]*255,0,255).round().astype('i4') for q in range(3)]
    d8=lambda a:np.diff(np.r_[0,a.ravel()]).astype('u1').tobytes(); open(OUT+'/far.bin','wb').write(gzip.compress(np.diff(np.r_[0,(h*10).round().astype('i4').ravel()]).astype('i2').tobytes()+b''.join(d8(q) for q in hz),9))
    r=np.concatenate([s2(FX,FZ+k*64,W,min(320,H-k),64) for k in range(0,H,320)]); bad=np.isnan(r[...,0]); rg=np.random.default_rng(4); nz=ni.gaussian_filter(rg.normal(size=bad.shape),2.5)*3+ni.gaussian_filter(rg.normal(size=bad.shape),9)*10
    lm=np.nanmedian(r[(land>0)&~bad],0); off=(gx[0,0]*0); sea=(land<1)&~bad; far=sea&(np.arange(W)[None,:]*64+FX>40000); deep=np.nanmedian(r[far if far.any() else sea],0); fill=np.where(land[...,None]>0,lm*(1+.22*nz[...,None]),deep)
    # outside the satellite tile: the picture mirrored at its edge, where that is land for land and sea for sea
    gx2=np.arange(W); gy2=np.arange(H); ok=np.where(~bad.all(0))[0]; l,q=ok[0]+2,ok[-1]-2; ok=np.where(~bad.all(1))[0]; t,u=ok[0]+2,ok[-1]-2; mir=lambda v,lo,hi:lo+np.abs((v-lo+(hi-lo))%(2*(hi-lo))-(hi-lo)); ix=mir(gx2,l,q); iy=mir(gy2,t,u); m=r[np.ix_(iy,ix)]; lnd=land[np.ix_(iy,ix)]
    same=((lnd==land)&~np.isnan(m[...,0]))[...,None]; bd=bad|(np.arange(W)<l)[None]|(np.arange(W)>q)[None]|(np.arange(H)<t)[:,None]|(np.arange(H)>u)[:,None]; sea2=(land<1)&bd; mm=np.where(same,m,fill); mm=np.where(sea2[...,None],np.minimum(mm,deep*1.6),mm); r=np.where(bd[...,None],mm,r); nir=r[...,3]
    wt=np.maximum(r[...,:3]-np.minimum(np.minimum(nir,.06),.6*r[...,:3].min(-1))[...,None]*np.array([.93,.93,.90]),.0012)*np.array([4.6,4.8,5.0]); wt=np.minimum(ni.gaussian_filter(wt,(2,2,0)),.45); c=np.where(land[...,None]>0,green(r),wt); Image.fromarray((lin2srgb(c)*255+.5).clip(0,255).astype('u1')).save(OUT+'/far.webp',quality=80,method=6)
    sd=(ni.distance_transform_edt(land)-ni.distance_transform_edt(1-land))*64; a=np.stack([np.clip(128+sd/2,0,255),np.where(land>0,60,255),np.where(land>0,40,0)],-1).astype('u1'); Image.fromarray(a).save(OUT+'/farx.webp',lossless=True,method=6)
    return dict(w=wN,h=hN,step=st,x0=FX,z0=FZ)
if __name__=='__main__':
    for q in 'fo': os.makedirs(f'{OUT}/{q}',exist_ok=True)
    os.makedirs(OUT+'/g',exist_ok=True); F=fineset() if 'far' not in sys.argv else []; print('fine',len(F)); dem([0],[0])
    with Pool(5) as p: fr=p.apply_async(far); R=p.map(fine,F,chunksize=8); FI=fr.get()
    ls=lambda q:sorted(f.split('.')[0] for f in os.listdir(f'{OUT}/{q}') if f[0]!='.')
    json.dump(dict(origin=[E0,N0],far=FI,c=ls('c'),h=ls('h'),f=ls('f'),o=ls('o'),g=ls('g'),b=[]),open(OUT+'/index.json','w'),separators=(',',':')); print('buildings',sum(r[1] for r in R))
