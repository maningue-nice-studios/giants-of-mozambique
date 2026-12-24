# Which place is being made: PLACE=tofo or PLACE=vilankulo in the environment. Each has a file in places/ with its origin, its square and its sources.
# World metres: x east, z south, from an origin in UTM 36S, or 37S for a place with ZONE=37. Run every script from a working folder that holds raw/, out/ and shots/.
import numpy as np, pickle, math, os, importlib.util
from pyproj import Transformer
HERE=os.path.dirname(os.path.realpath(__file__)); PLACE=os.environ.get('PLACE','tofo')
_s=importlib.util.spec_from_file_location('place_def',f'{HERE}/places/{PLACE}.py'); D=importlib.util.module_from_spec(_s); _s.loader.exec_module(D)
E0,N0=D.ORIGIN; X0,Z0,X1,Z1=D.SQUARE; FX,FZ,FW,FH=D.FAR; S0=4096
EPSG=32700+getattr(D,'ZONE',36); T=Transformer.from_crs(4326,EPSG,always_xy=True); TI=Transformer.from_crs(EPSG,4326,always_xy=True)
def w(lat,lon): X,Y=T.transform(lon,lat); return X-E0,N0-Y
OUT=os.path.abspath(f'{HERE}/../../docs/places/{PLACE}/data'); os.makedirs(OUT,exist_ok=True)
