# Tofo: UTM 36S minus the game's origin. World metres: x east, z south.
import numpy as np, pickle, math, os
from pyproj import Transformer
T=Transformer.from_crs(4326,32736,always_xy=True); TI=Transformer.from_crs(32736,4326,always_xy=True); E0,N0=750000,7360000
def w(lat,lon): X,Y=T.transform(lon,lat); return X-E0,N0-Y
OUT=os.path.abspath(os.path.join(os.path.dirname(os.path.realpath(__file__)),'../../docs/data'))
S0=4096
X0,Z0,X1,Z1=-49152,-36864,57344,69632          # the mapped square, all of it inside Sentinel tile 36KYU
FX,FZ,FW,FH=-73728,-73728,172032,172032        # the far sheet, out to the horizon
