# Vilankulo and the Bazaruto Archipelago. Pictures: Copernicus Sentinel-2, tiles 36KYA and 36KYB, 30 July 2026: no cloud at all, and low water over the banks.
ORIGIN=(750000,7590000); SQUARE=(-24576,-45056,32768,45056)
FAR=(-73728,-86016,172032,172032)
HOUSES=(35.18,-22.20,35.62,-21.45); DEM=(('S21','S22','S23','S24'),('E034','E035')); S2=('ya','yb')
AZ=(75,20,-55)      # where the sun stands during the flight: see SUN in docs/places/vilankulo/place.js
BANKS=True          # sand that lies dry at low water counts as land
RUNWAY=((-10991,27241),(-11598,25821))   # OpenStreetMap, in world metres; take-off and landing both towards the north-north-west, along the town
# the line of flight: x, z, metres inland of the shore (negative: out at sea), pull towards that line (0: exactly here), leg mark.
# Islands stay in the right-hand window: north through the bay, round the top of Bazaruto, south outside the dunes, and home over the sandbanks.
WP=[(-11950,23700,0,0),(-11500,21700,0,0),(-10100,20900,0,0),(-9000,22100,0,0),(-8800,24300,0,0),(-7600,26100,0,0),(-5000,26700,0,0),(-2300,25300,0,0),(-900,22800,0,0),(-1100,19800,0,0),(-1700,16500,0,0),(-2300,12800,0,0),(-2300,8800,0,0),(-1500,5000,0,0),(-1700,1000,0,0),(-3600,-3000,0,0),(-6000,-7600,0,0),
 (-8800,-12200,0,0),(-9800,-16500,0,0),(-8800,-20200,0,0),(-5800,-21900,0,0),(-1800,-22300,0,0),(900,-24600,0,0),(1600,-28400,0,0),(3400,-31300,0,0),'turn0',(6700,-31300,0,0),'turn1',(9000,-29000,0,0),(9300,-25500,-550,.7),(9200,-21500,-550,1),(9300,-17500,-550,1),(8900,-13500,-550,1),(7600,-9000,-550,1),(6700,-5000,-550,.8),(6400,-1200,0,0),(8000,1500,0,0),(9700,3700,0,0),(8900,6500,0,0),
 (5900,8600,0,0),(4400,11600,0,0),(3800,14800,0,0),(3300,18200,0,0),(2800,21700,0,0),(3700,25200,0,0),(5600,28200,0,0),(5000,31400,0,0),(1800,32600,0,0),(-2200,31300,0,0),(-6000,31000,0,0),(-8800,31500,0,0),(-10050,30300,0,0)]
WORLD=True; VIEW=(-16000,-36000,14000,38000)
import numpy as np
def shelter(x,z): # 0: the quiet sea behind the islands, 1: the open ocean. The line runs down the outer coast of Bazaruto, Benguerra and Magaruque to Sao Sebastiao
    e=np.interp(z,[-60000,-34000,-30500,-27500,-15000,-6600,1600,3500,14500,22000,29000,45000],[-30000,-9000,2500,7600,8000,6000,4700,4900,2950,2000,6500,12500]); q=np.interp(z,[-34000,-29000],[9000,900]); t=np.clip((x-e+300)/q,0,1); return .06+.94*t*t*(3-2*t)
CLOUDS=9000 # nothing white further out than this is sand
REEFS=((8671,3780,900),) # Two Mile Reef: x, z, metres
