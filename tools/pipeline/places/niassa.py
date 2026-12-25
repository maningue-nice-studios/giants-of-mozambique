# Niassa Reserve: Mount Mecula, the rock domes of Mbatamila and the Lugenda with its sandbanks. Pictures: Copernicus Sentinel-2C, 7 August 2026, tile 37LCG, in the middle of the dry season, when the woods have turned red.
ZONE=37
ORIGIN=(359000,8647000); SQUARE=(-20480,-24576,24576,20480)
FAR=(-94208,-94208,188416,188416)
HOUSES=(37.45,-12.45,37.95,-11.93); DEM=(('S12','S13'),('E036','E037','E038')); S2=('nia',)
LAKE=(-3000,0,24000,20000); DATUM=273.   # the Lugenda takes the place of the sea; heights are counted from its water where she meets it
BANKS=False; TIDAL=False; SANDY=False
import numpy as np
def shelter(x,z): return np.zeros_like(np.asarray(x,'f8'))+.0 # a river: no swell anywhere
# The river falls slowly on its way to the Rovuma: t is measured down the valley, the heights come from the height model
def level(x,z):
    t=.75*np.asarray(x,'f8')-.66*np.asarray(z,'f8')
    return np.interp(t,[-15400,-9300,-5600,-1300,3700,8700,10000,11100,12600,14000,15500,17000,20900],[0,-3,-4.5,-6.5,-8.5,-11.5,-13,-15.5,-18.5,-21,-23,-24.5,-27.5])
WORLD=True; VIEW=(-20000,-24000,24000,20000)
SKYLINE=False
RUNWAY=((-1549,-13340),(-2065,-12747)); LANDING=((-2065,-12747),(-1549,-13340))   # the strip of Mecula, on the map: off to the south-west, and in again over the town
# Out past the town of Mecula and round the southern foot of the mountain to its cliffs; away through the rock domes of Mbatamila and over the woods to the Lugenda; down the river, once round the domes beyond it with the clock, and home over the plain.
WP=[(-3400,-10600,0,0),(-4500,-8600,0,0),(-6000,-6700,0,0),(-8500,-7300,0,0),(-10200,-10000,0,0),(-10900,-12300,0,0),(-12000,-13500,0,0),(-13300,-13200,0,0),(-13700,-11500,0,0),(-13000,-8500,0,0),(-12700,-5000,0,0),(-12300,-1600,0,0),(-10300,1700,0,0),(-6900,5200,0,0),(-3400,8900,0,0),(-900,11700,0,0),(1300,13500,0,0),(3100,13400,0,0),(4250,12250,0,0),(5250,10050,0,0),(6200,7750,0,0),(7950,5650,0,0),(10550,4300,0,0),(13400,2850,0,0),'turn0',(15400,1900,0,0),'turn1',(17200,2700,0,0),(18500,5000,0,0),(18900,7900,0,0),(18100,10900,0,0),(16000,12400,0,0),(13900,11500,0,0),(12800,9300,0,0),(12700,6800,0,0),(12900,4000,0,0),(12300,900,0,0),(10000,-2300,0,0),(6200,-5300,0,0),(2500,-6700,0,0),(-1000,-7700,0,0),(-3300,-8900,0,0),(-3700,-10500,0,0)]
SIGMA=2.
CLEAR_BY=(60,(70,150),8,7) # low over the trees, and up again before every dome
COPPER=True # keep the reds of the dry season: no December green over the picture
