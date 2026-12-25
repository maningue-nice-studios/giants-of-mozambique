# Cahora Bassa: the dam, the gorge below it and the narrow end of the lake. Pictures: Copernicus Sentinel-2A, 13 December 2026, and further east 20 December 2026, tile 36LVH.
ORIGIN=(468000,8276000); SQUARE=(-32768,-12288,16384,12288)
FAR=(-94208,-94208,188416,188416)
HOUSES=(32.38,-15.72,32.86,-15.46); DEM=(('S15','S16','S17'),('E031','E032','E033','E034')); S2=('cba','cbb'); LATER=('cbb',)
LAKE=(-32768,-12288,16384,12288); DATUM=320.8
BANKS=False; TIDAL=False; SANDY=False
import numpy as np
def shelter(x,z): return np.zeros_like(np.asarray(x,'f8'))+.0 # a lake: no swell anywhere
WORLD=True; VIEW=(-32000,-12000,16000,12000)
SKYLINE=False
# The lake is the sea of this flight, and lies 320.8 metres above the real one. The river below the dam lies more than a hundred metres lower still
DAM=(489.1,-924.,172.1) # its crest lies on a circle, bent towards the lake: middle and radius, from the satellite picture
def level(x,z):
    x=np.asarray(x,'f8'); z=np.asarray(z,'f8'); r=np.interp(x,[330,900,1200,2200,3600,5000,7100,9900,16400],[-114.8,-114.8,-118.8,-122.8,-127.8,-133.8,-136.8,-142.8,-147.5])
    return np.where(((x>DAM[0])|(np.hypot(x-DAM[0],z-DAM[1])<DAM[2]+7))&(z<-600),r,0.)
RUNWAY=((7850,1440),(7330,80)); LANDING=((7850,1440),(7330,80))   # the airfield of Songo, 560 metres above the lake
# Out over the rim into the gorge, up the river, round the dam with the clock; up the narrow arm of the lake to the islands, round them, and home along the southern shore, past the pylons and the converter station and once round the town of Songo.
WP=[(7000,-900,0,0),(6700,-2000,0,0),(6300,-3100,0,0),(5500,-3700,0,0),(4500,-3300,0,0),(3500,-2300,0,0),(2400,-1500,0,0),(1700,-1350,0,0),(1000,-600,0,0),(330,-200,0,0),(-300,-560,0,0),(-370,-1200,0,0),(200,-1620,0,0),(850,-1400,0,0),(1020,-750,0,0),(500,-200,0,0),(-300,-150,0,0),(-1500,-250,0,0),(-2500,-480,0,0),(-3250,-1450,0,0),(-4150,-2600,0,0),(-5200,-3750,0,0),(-6600,-4000,0,0),(-8800,-3400,0,0),(-11500,-2700,0,0),(-14000,-2600,0,0),(-16500,-2700,0,0),(-18700,-2600,0,0),(-21000,-2000,0,0),(-23500,-2200,0,0),(-25500,-3100,0,0),(-27300,-3700,0,0),(-29000,-3700,0,0),(-30200,-3000,0,0),(-30300,-1900,0,0),(-29300,-1200,0,0),'turn0',(-27500,-1000,0,0),(-26000,-300,0,0),(-24500,-200,0,0),'turn1',(-23000,-900,0,0),(-21500,-2100,0,0),(-19700,-2700,0,0),(-17700,-2400,0,0),(-15500,-2500,0,0),(-13000,-2700,0,0),(-10900,-3000,0,0),(-8800,-3700,0,0),(-6900,-4200,0,0),(-5300,-4000,0,0),(-4300,-2800,0,0),(-3200,-1400,0,0),(-2000,-300,0,0),(-1100,150,0,0),(0,250,0,0),(1300,250,0,0),(2700,650,0,0),(4000,1200,0,0),(5200,1300,0,0),(6500,900,0,0),(7900,500,0,0),(9200,900,0,0),(9950,2100,0,0),(10080,3600,0,0),(9500,4620,0,0)]

SIGMA=2. # the last smoothing of the line: a tight circle round the dam
CLEAR_BY=(55,(70,150),4,5) # through a gorge she flies closer to the ground than along a beach
SLOPE=[(-200,560),(0,560),(300,562.2),(600,563.5),(1000,564),(1200,566.7),(1400,572.3),(1600,574.5)]
