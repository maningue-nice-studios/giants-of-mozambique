# Massinga to Pomene. Pictures: Copernicus Sentinel-2C, tiles 36KYV and 36KXV, 18 July 2026.
ORIGIN=(755000,7441000); SQUARE=(-20480,-32768,20480,32768)
FAR=(-86016,-86016,172032,172032)
HOUSES=(35.25,-23.45,35.7,-22.8); DEM=(('S23','S24'),('E034','E035','E036')); S2=('yv','xv'); LATER=()
BANKS=False; TIDAL=True; WET=((3700,-31000,7600,-24000),); SPITS=((3700,-31000,7600,-24000),(6900,-24600,11900,-21500)); SANDY=True   # the spit in front of the bay of Pomene has moved since the map was drawn: it is taken from the picture
RUNWAY=((-15967,24248),(-15712,25020))     # Massinga: the red strip in the satellite picture, at the position that OurAirports gives (MZ-0008); take-off to the south
LANDING=((8648,-19215),(8522,-19930))      # Pomene: OpenStreetMap and the picture; we come in from the south
SLOPE=((-50,102.4),(100,104.1),(200,104.6),(300,105.5),(600,105.2),(700,104),(1000,105)); LANDING_SLOPE=((-100,56),(0,57.1),(200,57.5),(300,57.1),(400,56),(600,53.8),(700,52.4),(800,50.3))
# the line of flight: x, z, metres inland of the shore (negative: out at sea), pull towards that line (0: exactly here), leg mark.
# Over the town to the coast, north just inside the beach with the sea to the right, between the dunes and the mangroves of Pomene and round the bay; then out over the bar and south along the outside of the beach, with the dunes to the right; back inland over the plain, and down on the strip of Pomene.
WP=[(-15000,26600,0,0),(-13800,26700,0,0),(-13050,25500,0,0),(-12950,23700,0,0),(-12400,22000,0,0),(-10900,21200,0,0),(-8900,21700,0,0),(-5000,24000,0,0),(-2300,24000,330,.6),(-1000,21800,230,1),(-500,18500,230,1),(-500,15000,230,1),(-500,12500,230,1),(-900,9500,230,1),(-900,6000,330,1),(100,3000,330,1),(900,0,330,1),(2300,-3500,330,1),(4300,-7000,330,1),(6600,-10500,330,1),(8700,-13800,330,.9),
 (10000,-16500,0,0),(10450,-18200,0,0),(9900,-19350,0,0),(8500,-20000,0,0),(7300,-20800,0,0),(6300,-21900,0,0),(5700,-23400,0,0),(4950,-25200,0,0),(4400,-27500,0,0),(3900,-29500,0,0),(3700,-31000,0,0),(4550,-31850,0,0),(5450,-31000,0,0),(5650,-29700,0,0),(6050,-28200,0,0),'turn0',(6700,-26500,-600,.5),(7700,-24600,-600,.9),'turn1',(9700,-23400,-600,.8),(11300,-22700,-600,.6),(12500,-21900,-600,.4),(12700,-20600,-600,.8),(12300,-18300,-600,1),(11300,-15600,-600,1),(9600,-12700,-600,1),(7600,-9600,-600,1),(5700,-6800,-600,1),(3900,-4000,-600,.8),
 (2300,-1700,0,0),(700,-900,0,0),(-300,-2000,0,0),(100,-3800,0,0),(1700,-6000,0,0),(3400,-8300,0,0),(4900,-10600,0,0),(6400,-13000,0,0),(7900,-15200,0,0),(8650,-16600,0,0)]
WORLD=True; VIEW=(-20000,-32500,16000,29000)
import numpy as np
def shelter(x,z): # 0: the bay of Pomene behind its spit, 1: the open ocean
    e=np.interp(z,[-29500,-27500,-26200,-24600,-23000,-22300,-21600],[4700,5400,5900,6800,8000,9400,11800]); t=np.clip((x-e+250)/500,0,1); s=.06+.94*t*t*(3-2*t); return np.where((z>-28500)&(z<-19000),s,1.)
