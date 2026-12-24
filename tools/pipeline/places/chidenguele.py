# Xai-Xai to Chidenguele. Pictures: Copernicus Sentinel-2C, tiles 36JWT and 36JXT, 18 July 2026.
ORIGIN=(580000,7236000); SQUARE=(-40960,-24576,61440,28672)
FAR=(-73728,-86016,172032,172032)
HOUSES=(33.35,-25.3,34.5,-24.85); DEM=(('S24','S25','S26'),('E033','E034','E035')); S2=('wt','xt'); LATER=()
BANKS=False; TIDAL=True; SANDY=True; MUDDY=True
BAYS=()
SPITS=((-31500,21500,-25500,25500),)   # the bar at the mouth of the Limpopo is taken from the picture
RUNWAY=((-3926,-11600),(-3966,-9803)); LANDING=((-3966,-9803),(-3926,-11600))   # the airport of Xai-Xai at Chongoene, from OpenStreetMap: off towards the south, down towards the north
# the line of flight: x, z, metres inland of the shore (negative: out at sea), pull towards that line (0: exactly here), leg mark.
# East behind the dunes along the lakes to Chidenguele and Nhambavale; home outside the surf, past the lighthouse, the big dunes and the reef of Xai-Xai; up the Limpopo from its mouth, over the bridge and round the town.
WP=[(-3900,-6500,0,0),(-3300,-2500,0,0),(-1300,1500,0,0),(1500,4300,0,0),(5000,5400,0,0),(8800,4600,0,0),(12500,2300,0,0),(15800,300,0,0),(19500,-300,0,0),(23000,-1600,0,0),(26500,-3300,0,0),(30200,-5600,0,0),(33700,-7600,0,0),(37500,-8900,0,0),(41000,-8900,0,0),(44000,-9500,0,0),(46200,-9700,0,0),(47700,-8900,0,0),(48300,-7600,0,0),
 'turn0',(47600,-5700,-400,.5),'turn1',(44000,-4300,-600,1),(41500,-3300,-350,1),(38000,-2050,-330,1),(36000,-1000,-450,1),(34000,300,-600,1),(29000,2500,-600,1),(24000,4000,-600,1),(19000,6000,-600,1),(14000,7500,-600,1),(9000,9000,-600,1),(4000,11000,-600,1),(-1000,13000,-600,1),(-6000,14800,-600,1),(-11000,17000,-600,1),(-16000,20000,-600,1),(-21000,21700,-600,1),(-25500,23500,-600,.8),
 (-28700,25000,0,0),(-30400,24300,0,0),(-30500,22300,0,0),(-30000,20000,0,0),(-30600,17500,0,0),(-30200,14500,0,0),(-28700,11500,0,0),(-26500,9300,0,0),(-23800,7300,0,0),(-21000,4900,0,0),(-18900,3750,0,0),(-16500,3480,0,0),(-14400,4000,0,0),(-13100,5500,0,0),(-11200,6200,0,0),(-9500,4900,0,0),(-7700,2600,0,0),(-6000,-600,0,0),(-4700,-4200,0,0),(-4150,-7200,0,0)]
WORLD=True; VIEW=(-38000,-16000,58000,27000)
import numpy as np
def shelter(x,z): # 0: the river and the lakes, 1: the open ocean. The shore runs from the south-west to the north-east
    e=np.interp(x,[-90000,-41000,-30500,-27500,-21000,-10500,0,9000,18000,27000,36000,45000,54000,62000,90000],[52000,28200,24600,23200,20600,16000,11300,8000,5200,1600,-1900,-5500,-7700,-10200,-20000]); t=np.clip((z-e+150)/400,0,1); return .06+.94*t*t*(3-2*t)
# the reef in front of the beach of Xai-Xai: the dark line in the picture, dry at low tide, with the pools behind it
LEDGES=([(-6780,14500),(-6500,14440),(-6200,14350),(-6000,14280),(-5800,14225),(-5620,14170)],46),
_q=LEDGES[0][0]; REEFS=tuple((_a[0]+(_b[0]-_a[0])*k/6,_a[1]+(_b[1]-_a[1])*k/6,38) for _a,_b in zip(_q,_q[1:]) for k in range(6))
