# Chimanimani: Dombe on the Lucite, the forest of Moribane, the north wall and the summit of Monte Binga, and the falls of the Mufomodzi. Pictures: Copernicus Sentinel-2C, 18 December 2026, tiles 36KVC, 36KVD, 36KWC and 36KWD.
ZONE=36
ORIGIN=(526000,7806000); SQUARE=(-24576,-24576,32768,20480)
FAR=(-94208,-94208,188416,188416)
HOUSES=(32.98,-20.04,33.57,-19.59); DEM=(('S19','S20','S21'),('E032','E033','E034')); S2=('cma','cmb','cmc','cmd')
LAKE=(-94000,-94000,-93000,-93000); DATUM=20.   # no sea and no lake: heights are counted from 20 metres above the real sea, lower than anything she flies over
BANKS=False; TIDAL=False; SANDY=False
RUNWAY=((24143,15134),(22855,15802)); LANDING=((24143,15134),(22855,15802))   # the strip among the round fields east of Dombe, on the map
# Out past Dombe, up the Mussapa along the forest of Moribane, round the northern end of the mountains into the green bowl under Monte Binga, along its wall and over the saddle to the summit, always on the Mozambican side; back over the plateau to the falls of the Mufomodzi, down its gorge, and home over the plain with Dombe on the right again.
WP=[(20500,16900,0,0),(17500,17000,0,0),(14500,16100,0,0),(11500,14000,0,0),(9000,10800,0,0),(6600,7000,0,0),(4400,3000,0,0),(3200,-1000,0,0),(2700,-5000,0,0),(1900,-9000,0,0),(1400,-13000,0,0),(-500,-17000,0,0),(-4000,-20200,0,0),(-8500,-21800,0,0),(-13500,-21200,0,0),(-18000,-19800,0,0),(-21000,-17200,0,0),(-22100,-14200,0,0),(-21700,-11400,0,0),'turn0',(-20400,-9700,0,0),(-18400,-9300,0,0),(-16700,-9000,0,0),(-16200,-7600,0,0),(-17600,-7300,0,0),(-18650,-7000,0,0),(-19300,-5600,0,0),(-19700,-3400,0,0),(-18600,-1700,0,0),(-16400,-1900,0,0),(-15300,-3800,0,0),(-15100,-6200,0,0),(-14300,-8200,0,0),(-12600,-8000,0,0),'turn1',(-11700,-6200,0,0),(-11400,-4000,0,0),(-10800,-1000,0,0),(-9900,2500,0,0),(-9700,5200,0,0),(-8400,7400,0,0),(-5400,6600,0,0),(-2000,4400,0,0),(1600,3800,0,0),(5500,5400,0,0),(9500,8600,0,0),(14500,11200,0,0),(18500,11900,0,0),(23000,11200,0,0),(26400,11500,0,0),(27900,12800,0,0),(26600,14100,0,0)]
WORLD=True; VIEW=(-26000,-25000,34000,21000)
SIGMA=2.
CLIMB=450
CLEAR_BY=(70,(70,150),10,9)
HIGH=[(-19480,-7260,1700,2475)] # a little higher than the people on the summit
COPPER=True # the picture is from December itself: no green to add
SKYLINE=False
RIVERS=[(0,-12000,20000,14000)]; RIVER_MIN=12000 # the Mussapa is only a line on the map
import numpy as np
def shelter(x,z): return np.zeros_like(np.asarray(x,'f8'))+.0
