# Ponta do Ouro to Santa Maria. Pictures: Copernicus Sentinel-2B, tiles 36JVR and 36JVS, 23 July 2026, and Sentinel-2A of the same day (vra, vsa) west of where that pass ends.
ORIGIN=(488000,7070000); SQUARE=(-16384,-53248,24576,49152)
FAR=(-94208,-94208,188416,188416)
HOUSES=(32.70,-26.95,33.08,-25.99); DEM=(('S26','S27','S28'),('E032',)); S2=('vr','vs','vra','vsa'); LATER=('vra','vsa')
BANKS=False; TIDAL=True; SANDY=True
BAYS=()
SPITS=((6400,-47200,9400,-44600),)   # the passage between Santa Maria and Inhaca is taken from the picture
RUNWAY=((-4230,37800),(-3990,37080)); LANDING=((-4230,37800),(-3990,37080))   # the airfield of Ponta do Ouro: two strips of sand that cross, as the satellite sees them. Off towards the north, and in again the same way
# the line of flight: x, z, metres inland of the shore (negative: out at sea), pull towards that line (0: exactly here), leg mark.
# North behind the dunes, along the west side of the lakes of the national park; up the bay side of Machangulo with its mangroves; round the point of Santa Maria through the narrow passage in front of Inhaca; home outside the surf, one point after the other, to Ponta do Ouro and its lighthouse, and a turn over the border.
WP=[(-3680,36100,0,0),(-3550,34700,0,0),(-3950,32900,0,0),(-4900,31300,0,0),(-5550,29500,0,0),(-5500,27200,0,0),(-4700,24000,0,0),(-3500,20500,0,0),(-2600,17200,0,0),(-2700,14000,0,0),(-3150,11000,0,0),(-2550,7600,0,0),(-1750,4400,0,0),(-1450,800,0,0),(-1250,-3200,0,0),(-1080,-7000,0,0),(-1200,-11000,0,0),(-1100,-15500,0,0),(-900,-19500,0,0),(-1500,-23000,0,0),(-2100,-26500,0,0),(-1900,-30500,0,0),(-1200,-34500,0,0),(100,-38500,0,0),(1700,-42000,0,0),(3900,-44200,0,0),(5900,-45200,0,0),
 'turn0',(7500,-45650,0,0),'turn1',(8750,-44950,0,0),(9150,-43300,-600,.6),(8700,-41000,-600,1),(8000,-37000,-600,1),(7300,-32000,-600,1),(6700,-27000,-600,1),(6300,-22000,-600,1),(5900,-17000,-600,1),(5300,-12000,-600,1),(5100,-7000,-600,1),(4700,-2000,-600,1),(4400,3000,-600,1),(3500,8000,-600,1),(2700,13000,-600,1),(2100,18000,-600,1),(2700,23000,-600,1),(2900,28000,-600,1),(2100,33000,-600,1),(1500,37000,-600,1),
 (2150,39300,0,0),(1500,41300,0,0),(-200,42500,0,0),(-2300,42600,0,0),(-4000,41500,0,0),(-4600,39900,0,0),(-4470,38700,0,0)]
WORLD=True; VIEW=(-14000,-51000,22000,47000)
import numpy as np
def shelter(x,z): # 0: Maputo Bay, the lakes and the river, 1: the open ocean east of the beach
    e=np.interp(z,[-90000,-46500,-45000,-38000,-30000,-20000,-10000,0,10000,18500,24000,34000,39000,50000],[16000,8000,8000,7000,6000,5000,4100,3500,2300,1300,2300,1200,1500,-600]); t=np.clip((x-e+150)/400,0,1); return .06+.94*t*t*(3-2*t)
