# Lake Niassa: from Metangula past Messumba and the white coves of the Manda Wilderness to the church of Cóbuè, and back over the open water. Pictures: Copernicus Sentinel-2A, 30 November 2026, tiles 36LXM and 36LXL, after the first rains.
ZONE=36
ORIGIN=(696000,8628000); SQUARE=(-20480,-40960,20480,40960)
FAR=(-94208,-94208,188416,188416)
HOUSES=(34.70,-12.85,35.05,-12.02); DEM=(('S11','S12','S13','S14'),('E033','E034','E035')); S2=('lna','lnb')
LAKE='map'; SHORE=(-24000,-40000,20000,40000); DATUM=474.5   # the lake takes the place of the sea, with the shore of the map; heights are counted from its water
WET=((-13300,2400,-10600,5000),(-10500,10600,-9000,13400),(-5800,-29200,-4700,-28000))   # the lagoons behind the sand spits and the river of Cóbuè, at the height of the lake
BANKS=False; TIDAL=False; SANDY=False
WORLD=True; VIEW=(-20000,-40000,20000,40000)
SKYLINE=False
RUNWAY=((-110,33200),(-285,32330)); LANDING=RUNWAY   # the strip on the tip of the peninsula of Metangula, from the picture; both times towards the north, so that the town lies to the right
# the line of flight: x, z, metres inland of the shore (negative: out on the lake), pull towards that line (0: exactly here), leg mark.
# Out with the coast to the right; round over the hills behind Cóbuè; back across the open water and then just inside the beach, with the lake and the evening to the right; round the bay of Metangula.
WP=[(-880,28600,-430,1),(-1300,27000,-430,1),(-2100,26000,-430,1),(-3200,25300,-430,1),(-4200,24300,-430,1),(-4500,22600,-430,1),(-4000,20800,-430,1),(-4500,18900,-430,1),(-5500,17500,-430,1),(-6000,15900,-430,1),(-7600,14800,-430,1),(-9100,13700,-430,1),(-10500,12500,-430,1),(-11200,10800,-430,1),(-11450,9000,-430,1),(-11800,6800,-430,1),(-12500,4900,-430,1),(-13500,3100,-430,1),(-13400,1500,0,0),(-11900,100,-430,1),(-11600,-1500,-430,1),(-11400,-3200,-430,1),(-11300,-4800,-430,1),(-11900,-6800,-430,1),(-11900,-8600,-430,1),(-11000,-10800,-430,1),(-10500,-13000,-430,1),(-9600,-15000,-430,1),(-9500,-17000,-430,1),(-10000,-19000,-430,1),(-10700,-21200,-430,1),(-11600,-23200,-430,1),(-11300,-24900,-430,1),(-9700,-26400,-430,1),(-7900,-27800,-430,1),(-6400,-28900,-430,1),(-5400,-30500,-430,1),(-4300,-31900,-430,1),(-2900,-33000,0,0),(-1100,-33900,0,0),'turn0',(700,-34000,0,0),(1700,-33100,0,0),(1500,-31900,0,0),(0,-31500,0,0),'turn1',(-1900,-30900,0,0),(-3500,-29500,0,0),(-4600,-28200,0,0),(-6500,-26900,0,0),(-8500,-25500,0,0),(-10100,-23900,0,0),(-10700,-22000,0,0),(-11100,-19500,0,0),(-11500,-16500,0,0),(-12000,-13000,0,0),(-12600,-9000,0,0),(-12800,-5000,0,0),(-12600,-1500,0,0),(-11900,1000,0,0),(-11150,3500,0,0),(-10000,5500,350,0.8),(-10400,8000,350,1),(-9900,10500,350,1),(-8900,12300,350,1),(-7000,13700,350,1),(-5000,14900,350,1),(-4600,16500,350,1),(-3700,18200,350,1),(-2700,20200,350,1),(-2800,22000,350,1),(-3000,23900,350,1),(-1500,25100,350,1),(-200,26600,350,1),(200,28500,350,1),(900,30300,500,0.8),(1900,31800,0,0),(2500,33500,0,0),(2400,35300,0,0),(1500,36500,0,0),(500,36300,0,0)]
SIGMA=2.
import numpy as np
def shelter(x,z): return np.zeros_like(np.asarray(x,'f8'))+.0
