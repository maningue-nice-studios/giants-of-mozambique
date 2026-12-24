# Coast, water, houses, roads and land use from Overture Maps (OpenStreetMap contributors and others), projected to the game's frame.
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import *
import pyarrow.parquet as pq, shapely
from shapely import wkb
from shapely.ops import transform
def tr(g): return transform(lambda x,y,z=None:(lambda a:(a[0]-E0,N0-a[1]))(T.transform(np.asarray(x),np.asarray(y))),g)
def rows(t): return pq.read_table(f'raw/ov_{t}.parquet').to_pylist()
def nm(r): return (r['names'] or {}).get('primary') or '' if r.get('names') else ''
def polys(g): return [p for p in getattr(g,'geoms',[g]) if p.geom_type=='Polygon']
dom=shapely.box(X0-4000,Z0-4000,X1+4000,Z1+4000); o=dict(ocean=[],build=[],water=[],road=[],land=[],pier=[],poi=[],tree=[])
rg=lambda p:([list(p.exterior.coords)],[list(h.coords) for h in p.interiors])
for r in rows('water'):
    g=wkb.loads(r['geometry'])
    if r['subtype']=='ocean': o['ocean'].append(tr(g))
    elif g.geom_type.endswith('Polygon') and r['subtype'] not in('physical','human_made'):
        for p in polys(tr(g)): a,b=rg(p); o['water'].append((r['class'],nm(r),a,b))
for t in('land','land_use'):
    for r in rows(t):
        g=wkb.loads(r['geometry'])
        if r['class']=='tree': q=tr(g); o['tree'].append((q.x,q.y))
        elif g.geom_type.endswith('Polygon') and r['class'] not in('land','islet','island'):
            for p in polys(tr(g)): a,b=rg(p); o['land'].append((r['class'],nm(r),a,b))
for r in rows('infrastructure'):
    g=tr(wkb.loads(r['geometry'])); o['pier'].append((r['class'],nm(r),g))
for r in rows('place'): g=tr(wkb.loads(r['geometry'])); o['poi'].append((g.x,g.y,nm(r),r['basic_category']))
for r in rows('segment'):
    if r['subtype']!='road': continue
    g=tr(wkb.loads(r['geometry']));
    if not g.intersects(dom): continue
    s=(r['road_surface'] or [{}])[0].get('value') or ''; o['road'].append((r['class'],s,nm(r),'',list(g.coords)))
t=pq.read_table('raw/ov_building.parquet',columns=['geometry','class','subtype','height','num_floors']); G=t['geometry'].to_pylist(); C=t['class'].to_pylist(); S=t['subtype'].to_pylist(); H=t['height'].to_pylist(); F=t['num_floors'].to_pylist()
for i in range(len(G)):
    g=wkb.loads(G[i]); b=g.bounds
    if not(D.HOUSES[0]<b[0]<D.HOUSES[2] and D.HOUSES[1]<b[1]<D.HOUSES[3]): continue
    for p in polys(tr(g)): o['build'].append((C[i] or S[i] or '',str(F[i] or ''),str(H[i] or ''),'',[(round(x,2),round(z,2)) for x,z in p.exterior.coords]))
pickle.dump(o,open('out/osm.pkl','wb')); print({k:len(v) for k,v in o.items()})
