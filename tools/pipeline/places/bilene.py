# Bilene. Pictures: Copernicus Sentinel-2B, tiles 36JWT and 36JWS, 23 July 2026, and Sentinel-2A of the same day (vta, vsa) west of where that pass ends.
ORIGIN=(527000,7204000); SQUARE=(-24576,-24576,36864,20480)
FAR=(-86016,-86016,172032,172032)
HOUSES=(32.95,-25.55,33.75,-25.0); DEM=(('S25','S26','S27'),('E032','E033','E034')); S2=('wt','ws','vta','vsa'); LATER=('vta','vsa')
AZ=(113,106,99)     # where the sun stands during the flight: see SUN in docs/places/bilene/place.js
BANKS=False; TIDAL=True; BAYS=((739,330),(4500,-2500),(5500,-3200),(-600,1500)); SPITS=((23000,-10200,28500,-6400),); SANDY=True   # the lagoon counts as a quiet bay; the bar at the mouth of the Limpopo is taken from the picture
RUNWAY=((-2994,-1821),(-2908,-1142)); LANDING=RUNWAY   # the old airfield of Bilene, OpenStreetMap, in world metres; both ways towards the lagoon
SLOPE=((-50,40.4),(50,41.4),(200,39.9),(350,38.8),(500,37.0),(600,35.9),(700,35.5))   # it runs downhill to the south, six metres in all
# the line of flight: x, z, metres inland of the shore (negative: out at sea), pull towards that line (0: exactly here), leg mark.
# Land and lagoon stay in the right-hand window: along the inland side of the lagoon, past the lakes to the Limpopo, down the river past the lighthouse to its mouth, down the whole length of the nesting beach, and back behind the dunes.
WP=[(-2720,300,0,0),(-2350,1100,0,0),(-1450,1300,0,0),(-300,400,0,0),(1100,-900,0,0),(2800,-2750,0,0),(5200,-4700,0,0),(8000,-6000,0,0),(11500,-7900,0,0),(15500,-9000,0,0),(19300,-11300,0,0),(21500,-14300,0,0),(23000,-16900,0,0),(24500,-17900,0,0),(26000,-17000,0,0),(26200,-15100,0,0),(25200,-13000,0,0),(24480,-11300,0,0),'turn0',(24500,-9900,0,0),(25250,-8500,0,0),(25400,-7300,0,0),'turn1',(24400,-6500,0,0),(23100,-6100,-600,.5),(20400,-5450,-600,.9),(17300,-4200,-600,1),(14400,-2900,-600,1),(11500,-1600,-600,1),(8300,-100,-600,1),(5100,1400,-600,1),(1900,2900,-600,1),
 (-1300,4750,-600,1),(-3200,5950,-600,1),(-6100,7000,-600,1),(-9000,8900,-600,1),(-12200,10850,-600,1),(-14700,12300,-600,.7),(-17200,13500,0,0),(-19000,12900,0,0),(-19600,10900,0,0),(-18600,8900,0,0),(-15900,7000,0,0),(-12300,4500,0,0),(-9400,2500,0,0),(-7900,300,0,0),(-7500,-2300,0,0),(-6700,-4500,0,0),(-5000,-5600,0,0),(-3500,-5000,0,0)]
WORLD=True; VIEW=(-24000,-22000,33000,17000)
import numpy as np
def shelter(x,z): # 0: the lagoon and the river, 1: the open ocean. The shore runs from the south-west to the north-east, straight as a rope
    e=np.interp(x,[-90000,-14720,-6080,-1280,8320,17280,25920,33000,90000],[52000,11600,6350,4100,-760,-4850,-9000,-12000,-32000]); t=np.clip((z-e+250)/500,0,1); return .06+.94*t*t*(3-2*t)
