# Pemba: the bay, Wimbe and Murrebue. Pictures: Copernicus Sentinel-2A, 18 May 2026, and Sentinel-2B, 21 May 2026, tile 37LFF, close to low water.
ZONE=37; ORIGIN=(660000,8570000); SQUARE=(-12288,-12288,16384,32768)
FAR=(-94208,-94208,188416,188416)
HOUSES=(40.38,-13.27,40.65,-12.84); DEM=(('S13','S14'),('E039','E040','E041')); S2=('ffa','ffb')
BANKS=True; TIDAL=True; SANDY=True
RUNWAY=((5672,7743),(5086,6036)); LANDING=((5672,7743),(5086,6036))   # 17/35: OurAirports. Off towards the north, and in again from the south
# the line of flight: x, z, metres inland of the shore (negative: out at sea), pull towards that line (0: exactly here), leg mark.
# Out over the isthmus; across the mouth of the bay and round it against the clock, so that the land stays on the right: the green cape in the north, the mangroves in the south, the harbour; round the point of Paquitequete and along the north beaches to Wimbe and the lighthouse; down the lagoon behind the reef to Murrebue; a turn over the south end and home over the land, with the lagoon on the right once more.
WP=[(4750,4700,0,0),(4750,3100,0,0),(4550,1700,0,0),(3700,850,0,0),(2600,350,0,0),(1700,-700,0,0),(900,-2300,0,0),(-100,-3600,0,0),(-1200,-4100,0,0),(-3000,-3500,0,0),(-4900,-2300,0,0),(-6200,-500,0,0),(-6700,1500,0,0),(-6400,3500,0,0),(-5400,5300,0,0),(-4300,7000,0,0),(-3200,8400,0,0),(-1500,9200,0,0),(400,9300,0,0),(1900,8500,0,0),(2500,7100,0,0),(2000,5700,0,0),(700,4700,0,0),(-500,3700,0,0),(-400,2500,0,0),(700,1500,0,0),(2200,1000,0,0),(3500,1300,0,0),(4700,2500,0,0),(5900,3500,0,0),(7100,3650,0,0),(8300,3250,0,0),(9800,2650,0,0),(11500,2500,0,0),(12700,3500,0,0),(13100,5000,0,0),(12700,6900,0,0),(12100,8700,0,0),(11200,10400,0,0),(10400,12200,0,0),(9450,14000,0,0),(9050,15700,0,0),(8950,17400,0,0),(9150,19300,0,0),(9700,21200,0,0),(9900,23200,0,0),'turn0',(9700,25000,0,0),(8900,26100,0,0),(7800,26000,0,0),'turn1',(7300,24900,0,0),(7300,23000,0,0),(7450,21000,0,0),(7500,19000,0,0),(7400,17000,0,0),(7450,15000,0,0),(7350,13200,0,0),(6900,11500,0,0),(6350,9900,0,0),(6050,8900,0,0)]
WORLD=True; VIEW=(-12000,-12000,16000,32000)
import numpy as np
def shelter(x,z): # 0: the bay and the lagoon, 1: the open ocean outside the reef
    e=np.interp(z,[-90000,-26000,-12000,-6000,-1500,1500,3000,5000,8000,11000,13500,18000,24000,32000,90000],[20000,17000,9000,7000,5500,8500,12800,13500,12600,11800,10900,10900,10400,10300,10000]); t=np.clip((x-e+500)/1000,0,1); return .06+.94*t*t*(3-2*t)
SKYLINE = True # tall and large buildings also go into data/skyline.bin, see skyline.py
