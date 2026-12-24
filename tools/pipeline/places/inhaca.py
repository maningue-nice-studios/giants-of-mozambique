# Maputo to Inhaca. Pictures: Copernicus Sentinel-2B, tiles 36JVS, 36JVR and 36JWS, 23 July 2026, and Sentinel-2A of the same day (vsa, vra) west of where that pass ends.
ORIGIN=(476000,7110000); SQUARE=(-36864,-36864,32768,40960)
FAR=(-86016,-86016,172032,172032)
HOUSES=(32.42,-26.50,33.05,-25.83); DEM=(('S25','S26','S27'),('E031','E032','E033','E034')); S2=('vs','vr','ws','vsa','vra'); LATER=('vsa','vra')
AZ=(95,75,40)       # where the sun stands during the flight: see SUN in docs/places/inhaca/place.js
BANKS=False; TIDAL=True; MANGROVE=((10400,14200,14600,23200),); SPITS=((12500,-19500,23800,-3600),); SANDY=True   # no picture at low water, but every shore here is sand: no rock at the waterline
RUNWAY=((-19424,-22985),(-17724,-23092))   # Maputo, 10/28: OpenStreetMap, in world metres; take-off towards the bay
LANDING=((17021,-14274),(16863,-14901))    # Inhaca: we come in from the south
# the line of flight: x, z, metres inland of the shore (negative: out at sea), pull towards that line (0: exactly here), leg mark.
# Land stays in the right-hand window: down the Marginal, up to the bridge, along the shore of Katembe, round the plains of the park against the clock, up the bay side of Machangulo and Inhaca, and down the ocean side to the landing.
# At the harbour she flies one full circle round the bridge, right-handed, so that it stays in the photographer's window all the way round.
WP=[(-14800,-23500,0,0),(-12300,-23700,0,0),(-10700,-22900,0,0),(-10900,-21400,0,0),(-13500,-20100,-650,.8),(-15200,-18000,-650,1),(-16000,-16000,-650,1),(-17300,-15400,0,0),(-18600,-15750,0,0),(-20288,-16140,0,0),(-20848,-16290,0,0),(-21258,-16700,0,0),(-21408,-17260,0,0),(-21258,-17820,0,0),(-20848,-18230,0,0),(-20288,-18380,0,0),(-19728,-18230,0,0),(-19318,-17820,0,0),(-19168,-17260,0,0),(-19318,-16700,0,0),(-19728,-16290,0,0),(-19500,-15400,0,0),(-19700,-14300,0,0),(-18800,-12600,-600,.4),(-17000,-11300,-600,1),(-14500,-9000,-600,1),(-11600,-4400,-600,1),(-9000,-500,-600,1),(-8600,2800,-600,.7),(-7400,4700,0,0),
 (-4400,5300,-600,.5),(-1600,6900,-600,1),(1300,10100,-600,.9),(3300,12600,0,0),(3900,15300,0,0),(3000,18600,0,0),(2100,22500,0,0),(2100,26500,0,0),(2900,30200,0,0),(4400,33300,0,0),'turn0',(6700,34900,0,0),'turn1',(9400,34500,0,0),(10850,32100,0,0),(12100,28700,0,0),(12450,24800,0,0),(12350,21000,0,0),(11000,17600,0,0),(9900,14600,0,0),(9900,11000,-650,.7),(10200,7000,-650,1),(11900,2000,-650,1),(12900,-1500,0,0),(12700,-4800,0,0),(12600,-7800,0,0),
 (13600,-11300,-600,.8),(14000,-14000,0,0),(13000,-16100,0,0),(13100,-18100,0,0),(14900,-18900,0,0),(17800,-18700,0,0),(20700,-18950,0,0),(23200,-18750,0,0),(24300,-17000,0,0),(23400,-14500,-600,.8),(21700,-10500,-600,1),(21000,-7200,0,0),(21100,-4700,0,0),(20500,-2900,0,0),(19400,-2900,0,0),(18950,-4600,0,0)]
WORLD=True; VIEW=(-36000,-36000,32000,40000)
import numpy as np
def shelter(x,z): # 0: the bay, 1: the open ocean. The line runs from the point of Macaneta to the northern end of Inhaca and then down the outer coast
    e=np.interp(z,[-90000,-36000,-28500,-19000,-17500,-10000,-5000,0,15000,40000,90000],[-2500,-3000,-2000,14000,23000,20800,20100,19500,18000,15500,9000]); q=np.interp(z,[-28000,-18000],[9000,900]); t=np.clip((x-e+300)/q,0,1); return .06+.94*t*t*(3-2*t)
CEMENT=((-20500,-17300),(-19300,-16950),(-18600,-16450),(-17300,-16050),(-16500,-16300),(-15600,-18400),(-15000,-19500),(-17000,-19300),(-18600,-19300),(-20200,-18700))   # the city of concrete, from the station to the Polana
def floors(x,z,area,r): # OpenStreetMap knows the floors of one house in twelve here. A guess for the others, so that the city has its blocks: r is chance, 0..1
    import shapely; global _C; _C=globals().get('_C') or shapely.Polygon(CEMENT)
    if not 180<area<1500 or not shapely.contains_xy(_C,x,z): return 0
    return 0 if r>.62 else 3 if r>.40 else 4 if r>.22 else 6 if r>.10 else 9 if r>.03 else 14

SKYLINE = True # tall and large buildings also go into data/skyline.bin, see skyline.py
LANDING_Y = 3.8 # the ground of the strip in the game, read there
