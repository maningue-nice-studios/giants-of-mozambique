"""The map of Mozambique on the title page: writes docs/js/country.js.
Run after a flight is added:  python tools/pipeline/country.py FOLDER
FOLDER holds ne_10m_admin_0_countries, ne_10m_admin_1_states_provinces and ne_10m_lakes (.geojson) from
https://github.com/nvkelso/natural-earth-vector/tree/master/geojson (public domain). Needs shapely and pyproj."""
import glob,json,math,os,re,sys
from shapely.geometry import shape,box,LineString
from shapely.ops import unary_union,transform
from pyproj import Transformer
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'); C=math.cos(math.radians(-19)); B=box(16,-31,56,-4)
read=lambda n: json.load(open(os.path.join(sys.argv[1],n+'.geojson')))['features']
U=lambda lon,lat: ((lon-30)*C*100,(-10-lat)*100)
def path(g,least=8):
    out=''
    for p in getattr(g,'geoms',[g]):
        if p.geom_type=='Polygon' and p.area>=least: out+='M'+'L'.join(f'{x:.0f} {y:.0f}' for x,y in list(p.exterior.coords)[:-1])+'Z'
    return out
solid=lambda f: shape(f['geometry']).buffer(0)
lakes=unary_union([solid(f) for f in read('ne_10m_lakes') if f['properties'].get('scalerank',9)<=6]).intersection(B)
land=unary_union([solid(f) for f in read('ne_10m_admin_1_states_provinces') if f['properties']['adm0_a3']=='MOZ']).difference(lakes)
near=unary_union([solid(f) for f in read('ne_10m_admin_0_countries') if f['properties']['ADM0_A3'] in ('ZAF','SWZ','ZWE','ZMB','MWI','TZA','MDG','COM','LSO','BWA','NAM','AGO','COD','KEN','UGA','RWA','BDI')]).intersection(B).difference(lakes)
at={}
for r in sorted(glob.glob(os.path.join(ROOT,'docs','places','*','data','route.json'))):
    p=r.split(os.sep)[-3]; s=open(os.path.join(ROOT,'tools','pipeline','places',p+'.py')).read(); z=re.search(r'ZONE=(\d+)',s); o=json.loads('['+re.search(r'ORIGIN=\(([^)]*)\)',s)[1]+']')
    T=Transformer.from_crs(32700+(int(z[1]) if z else 36),4326,always_xy=True); c=LineString([U(*T.transform(o[0]+a[0],o[1]-a[1])) for a in json.load(open(r))['p']]).simplify(.35).centroid; at[p]=(round(c.x),round(c.y))
open(os.path.join(ROOT,'docs','js','country.js'),'w',encoding='utf-8').write(f"""// The map on the title page. Made by tools/pipeline/country.py from Natural Earth (public domain) and the line of every flight: do not edit by hand.
// 100 units are one degree of latitude; x runs east from 30° E, y south from 10° S.
export const LAND = '{path(transform(U,land).buffer(.4).buffer(-.4).simplify(1.6))}';
export const NEIGHBOURS = '{path(transform(U,near).simplify(2.5))}';
export const LAKES = '{path(transform(U,lakes).simplify(1.5))}';
export const AT = {{ {', '.join(f'{k}: [{x}, {y}]' for k,(x,y) in at.items())} }}; // the middle of each flight
""")
