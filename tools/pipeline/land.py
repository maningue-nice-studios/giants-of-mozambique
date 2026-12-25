# Land is everything the ocean is not
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from common import *
from shapely.geometry import box
import shapely
from shapely.ops import unary_union
import rasterio.features, rasterio.transform
from scipy import ndimage as ni
o=pickle.load(open('out/osm.pkl','rb')); LAKE=getattr(D,'LAKE',None)
if LAKE=='map': # a lake so large that the picture does not hold it: its shore and its islands come from the map
    import pyarrow.parquet as pq; from shapely.ops import transform
    g=max((shapely.from_wkb(r['geometry']) for r in pq.read_table('raw/ov_water.parquet').to_pylist() if r.get('class')=='lake'),key=lambda g:g.area)
    sea=transform(lambda x,y:(lambda X,Y:(X-E0,N0-Y))(*T.transform(x,y)),g).buffer(0).intersection(box(FX-9,FZ-9,FX+FW+9,FZ+FH+9))
    b=getattr(D,'SHORE',None)
    if b: # near the line of flight the shore of the day the picture was taken: a lake rises and falls by metres over the years. x0, z0, x1, z1
        from s2lib import s2; import rasterio.features as rf; W,H=(b[2]-b[0])//10,(b[3]-b[1])//10; c=np.concatenate([s2(b[0],b[1]+k*10,W,min(1000,H-k),10,('B03','B04','B08')) for k in range(0,H,1000)]); c=ni.gaussian_filter(np.nan_to_num(c,nan=.05),(.6,.6,0)); n=c[...,2]
        wet=ni.binary_opening(n<np.maximum(c[...,0],c[...,1])*1.02,iterations=1); old=rf.rasterize([(sea,1)],out_shape=(H,W),transform=rasterio.transform.Affine(10,0,b[0],0,10,b[1]),dtype='uint8')>0; wet|=ni.binary_erosion(old,iterations=25); lab,k=ni.label(wet); keep=np.bincount(lab[old&wet].ravel(),minlength=k+1)>500; keep[0]=False; wet=keep[lab]; hole,k=ni.label(~wet); size=np.bincount(hole.ravel()); wet|=(size[hole]<4)
        sea=unary_union([sea.difference(box(*b))]+[shapely.geometry.shape(q).buffer(5).simplify(4) for q,_ in rf.shapes(wet.astype('u1'),mask=wet,transform=rasterio.transform.Affine(10,0,b[0],0,10,b[1]))])
    print('lake km2',round(sea.area/1e6,1))
elif LAKE: # a flight with no sea: the lake of the satellite picture takes its place. x0, z0, x1, z1. Water by the green and the near infrared; the sheets of more than 5 ha, with their islands
    from s2lib import s2; import rasterio.features as rf; W,H=(LAKE[2]-LAKE[0])//10,(LAKE[3]-LAKE[1])//10; c=ni.gaussian_filter(s2(LAKE[0],LAKE[1],W,H,10,('B03','B04','B08')),(.6,.6,0)); n=c[...,2]; wet=ni.binary_opening((n<np.maximum(c[...,0],c[...,1])*1.02)|((n<.15)&(c[...,0]>.074)),iterations=1); lab,k=ni.label(wet); size=np.bincount(lab.ravel()); wet&=size[lab]>500; hole,k=ni.label(~wet); size=np.bincount(hole.ravel()); wet|=(size[hole]<12)
    sea=unary_union([shapely.geometry.shape(q).buffer(5).simplify(4) for q,_ in rf.shapes(wet.astype('u1'),mask=wet,transform=rasterio.transform.Affine(10,0,LAKE[0],0,10,LAKE[1]))]); sea=box(FX,FZ,FX+900,FZ+900) if sea.is_empty else sea; print('lake km2',round(sea.area/1e6,1))
else: sea=unary_union([g.buffer(.5) for g in o['ocean']]+[box(min(FX+FW,max(g.bounds[2] for g in o['ocean'])-50),FZ-9,FX+FW+9,FZ+FH+9)])
print('sea bounds',sea.bounds)
if getattr(D,'TIDAL',False): # wide rivers that run into the bay belong to the sea: one sheet of water, with no step at the mouth
    R=[shapely.Polygon(r,[h for h in hs if len(h)>3]).buffer(.5) for k,n,rs,hs in o['water'] if k in('river','canal','tidal_channel','water','stream') for r in rs if len(r)>3]; R=[r for r in R if r.area>2e5]; edge=[sea.intersection(box(FX,FZ,FX+FW,FZ+FH)).simplify(2)]; found=[]
    while edge: new=[r for r in R if any(r.distance(q)<60 for q in edge)]; R=[r for r in R if not any(r is q for q in new)]; found+=new; edge=new
    found+=[r for k,n,rs,hs in o['water'] for r in [shapely.Polygon(q,[h for h in hs if len(h)>3]).buffer(0) for q in rs if len(q)>3] if any(r.contains(shapely.Point(p)) for p in getattr(D,'BAYS',()))] # a lagoon that people know as a bay, with beaches and boats of its own
    print('tidal km2',round(sum(q.area for q in found)/1e6,1)); sea=unary_union([sea]+[q.buffer(35) for q in found])
L=box(FX,FZ,FX+FW,FZ+FH).difference(sea)
for b in getattr(D,'MANGROVE',()): # OpenStreetMap draws some creeks as wide as their mangroves: what is green in the satellite picture is land. x0, z0, x1, z1
    from s2lib import s2; import rasterio.features as rf; W,H=(b[2]-b[0])//10,(b[3]-b[1])//10; c=s2(b[0],b[1],W,H,10,('B04','B08')); v=(c[...,1]-c[...,0])/(c[...,1]+c[...,0]+.02); g=ni.binary_opening(ni.gaussian_filter((v>.3).astype('f4'),1.)>.5,iterations=2)
    L=unary_union([L]+[shapely.geometry.shape(q).buffer(6).simplify(5) for q,_ in rf.shapes(g.astype('u1'),mask=g,transform=rasterio.transform.Affine(10,0,b[0],0,10,b[1]))]); print('mangrove km2',g.sum()/1e4)
for b in getattr(D,'WET',()): # where the sea has moved a spit since the map was drawn: what is water in the satellite picture is taken from the land. x0, z0, x1, z1
    from s2lib import s2; import rasterio.features as rf; W,H=(b[2]-b[0])//10,(b[3]-b[1])//10; c=ni.gaussian_filter(s2(b[0],b[1],W,H,10,('B03','B08')),(.7,.7,0)); wet=ni.binary_opening((c[...,1]<.12)&(c[...,1]<c[...,0]*.95),iterations=1); lab,k=ni.label(wet); size=np.bincount(lab.ravel()); wet&=size[lab]>300
    L=L.difference(unary_union([shapely.geometry.shape(q).buffer(5).simplify(4) for q,_ in rf.shapes(wet.astype('u1'),mask=wet,transform=rasterio.transform.Affine(10,0,b[0],0,10,b[1]))])); print('wet km2',wet.sum()/1e4)
for b in getattr(D,'SPITS',()): # spits and bars that stand dry in the satellite picture, though the map calls them sea. Sand is brighter in the near infrared than in green; surf is not. x0, z0, x1, z1
    from s2lib import s2; import rasterio.features as rf; W,H=(b[2]-b[0])//10,(b[3]-b[1])//10; c=ni.gaussian_filter(s2(b[0],b[1],W,H,10,('B03','B08')),(.7,.7,0)); dry=ni.binary_opening((c[...,1]>.13)&(c[...,1]>c[...,0]*1.12),iterations=1); lab,k=ni.label(dry); size=np.bincount(lab.ravel()); dry&=size[lab]>25
    B=unary_union([shapely.geometry.shape(q).buffer(5).simplify(4) for q,_ in rf.shapes(dry.astype('u1'),mask=dry,transform=rasterio.transform.Affine(10,0,b[0],0,10,b[1]))]).difference(L.intersection(box(*b)).buffer(4)); print('spits km2',B.area/1e6); pickle.dump([p for p in getattr(B,'geoms',[B]) if p.geom_type=='Polygon' and p.area>1500],open('out/banks.pkl','wb')); L=unary_union([L,B.buffer(4.5)])
for q,w in getattr(D,'LEDGES',()): L=unary_union([L,shapely.LineString(q).buffer(w/2)])   # reefs that stand out of the water at low tide, drawn by hand along the dark line in the satellite picture: points, and how wide
if D.BANKS: # sand that lies dry at low water: bright in the near infrared, where water is black. From the satellite picture itself, 10 m at a time
    from s2lib import s2; import rasterio.features as rf; W,H=(X1-X0)//10,(Z1-Z0)//10
    c=np.concatenate([s2(X0,Z0+k*10,W,min(1024,H-k),10,('B03','B08')) for k in range(0,H,1024)]); g,n=c[...,0],c[...,1]; dry=ni.gaussian_filter(((n>.095)&(n>g*.75)).astype('f4'),1.)>.5
    dry=ni.binary_opening(dry,iterations=2); lab,k=ni.label(dry); size=np.bincount(lab.ravel()); dry&=size[lab]>60; print('dry share',dry.mean())
    B=[shapely.geometry.shape(q).buffer(6).buffer(-6).simplify(5) for q,v in rf.shapes(dry.astype('u1'),mask=dry,transform=rasterio.transform.Affine(10,0,X0,0,10,Z0))]; banks=unary_union(B).intersection(sea); pickle.dump([p for p in getattr(banks,'geoms',[banks]) if p.geom_type=='Polygon' and p.area>4000],open('out/banks.pkl','wb')); print('banks km2',banks.area/1e6); L=unary_union([L,banks.buffer(1)])
land=[p for p in getattr(L,'geoms',[L]) if p.area>30]; print('land',len(land),sum(p.area for p in land)/1e6); land=[p.simplify(.4) for p in land]; pickle.dump(land,open('out/land.pkl','wb'))
r=32; W=(X1-X0)//r;H=(Z1-Z0)//r
m=rasterio.features.rasterize([(p,1) for p in land],out_shape=(H,W),transform=rasterio.transform.Affine(r,0,X0,0,r,Z0),dtype='uint8')
s=np.full(m.shape,9e3) if m.all() else ni.distance_transform_edt(m)*r-ni.distance_transform_edt(1-m)*r; np.save('out/sdf32.npy',s.astype('f4')); print(m.mean())
from PIL import Image; Image.fromarray((m*255)[::2,::2]).save('shots/land.png')
