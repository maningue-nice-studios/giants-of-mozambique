# Gurúè and Monte Namuli: the tea fields under the massif, the valley of the Licungo and the mountain itself. Pictures: Copernicus Sentinel-2A, 1 May 2026, tiles 37LBC and 37LBD, at the end of the rains; where a cloud stood, a later day.
ZONE=37
ORIGIN=(285000,8292000); SQUARE=(-16384,-16384,16384,12288)
FAR=(-94208,-94208,188416,188416)
HOUSES=(36.84,-15.58,37.23,-15.24); DEM=(('S15','S16','S17'),('E035','E036','E037','E038')); S2=('guc','gud','gue','guf'); LATER=('gue','guf')
LAKE=(-94000,-94000,-93000,-93000); DATUM=450.   # no sea and no lake: heights are counted from 450 metres above the real sea, lower than anything she flies over
BANKS=False; TIDAL=False; SANDY=False
RUNWAY=((-225,7485),(-972,7147)); LANDING=((-225,7485),(-972,7147))   # the grass strip of Gurúè, on the map
# Out past the town and its tea, up the valley of the Licungo past the waterfall, behind the massif and round Monte Namuli with the clock, so that the mountain stays on the right; over the plateau of Muretha, across the valley of the Malema, and home along the foot of the mountains, over tea all the way.
WP=[(-2500,6350,0,0),(-3200,5400,0,0),(-3300,4100,0,0),(-3100,2700,0,0),(-2950,1300,0,0),(-2850,0,0,0),(-2750,-1500,0,0),(-2800,-3100,0,0),(-3050,-4700,0,0),(-2800,-6500,0,0),(-2000,-8100,0,0),(-700,-9300,0,0),(1200,-10000,0,0),(3200,-10300,0,0),(5200,-10900,0,0),(7200,-11100,0,0),(8800,-10400,0,0),(9300,-9000,0,0),(8500,-7700,0,0),(7000,-7300,0,0),(5700,-7800,0,0),'turn0',(4900,-7600,0,0),(4700,-6500,0,0),(5300,-5300,0,0),(6700,-4500,0,0),'turn1',(8300,-4400,0,0),(9800,-3800,0,0),(10600,-2500,0,0),(10700,-800,0,0),(10500,900,0,0),(9900,2600,0,0),(9000,4300,0,0),(7700,5200,0,0),(6400,5200,0,0),(5000,4600,0,0),(3400,4500,0,0),(2100,5500,0,0),(900,5700,0,0),(0,4600,0,0),(-250,3000,0,0),(-800,1700,0,0),(-2000,1150,0,0),(-3500,1000,0,0),(-5000,950,0,0),(-6500,850,0,0),(-8200,300,0,0),(-10300,-500,0,0),(-12000,-1700,0,0),(-12700,-3500,0,0),(-11700,-4650,0,0),(-9800,-4500,0,0),(-8500,-3300,0,0),(-7800,-1700,0,0),(-7300,300,0,0),(-7000,2300,0,0),(-6700,4200,0,0),(-5900,6300,0,0),(-4400,8100,0,0),(-2300,9400,0,0),(0,10000,0,0),(2000,9900,0,0),(3000,9250,0,0),(2700,8750,0,0),(1870,8433,0,0)]
WORLD=True; VIEW=(-16000,-16000,24000,12000)
SIGMA=2.
CLIMB=700 # metres above the field after eleven kilometres: the mountains begin right behind the town
CLEAR_BY=(70,(70,150),10,9)
SKYLINE=False
import numpy as np
def shelter(x,z): return np.zeros_like(np.asarray(x,'f8'))+.0
