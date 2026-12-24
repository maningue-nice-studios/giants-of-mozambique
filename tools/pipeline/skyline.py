# The city from far away: towns.js builds real houses only near the aeroplane, so every tall or large building also gets a plain box, a little smaller than itself, that shows from the other side of the bay.
# Reads data/o and data/m, writes data/skyline.bin: int16 [x, z, width, depth, turn, height, ground, 0] per building, in steps of 4 m, 4 m, .1 m, .1 m, 1/10000 rad, .1 m, .1 m
import sys,os,glob,json,gzip; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import D,OUT
from demlib import dem
import numpy as np
from shapely.geometry import Polygon
if __name__=='__main__' and getattr(D,'SKYLINE',False):
    o=[]
    for f in glob.glob(OUT+'/[om]/*_*.bin'):
        i,j=map(int,os.path.basename(f)[:-4].split('_'))
        for b in json.loads(gzip.open(f).read()):
            p=np.array(b[2:],float).reshape(-1,2)/10; h=b[1]/10
            if len(p)<3: continue
            q=Polygon(p); 
            if not q.is_valid or not(h>=9 or q.area>350): continue
            c=np.array(q.minimum_rotated_rectangle.exterior.coords)[:3]; u,v=c[1]-c[0],c[2]-c[1]; w,d=np.hypot(*u),np.hypot(*v); m=(c[0]+c[2])/2+[i*1024,j*1024]; k=np.sqrt(min(1,q.area/(w*d))) # an L-shaped house becomes a smaller square one
            o.append([*m,w*k,d*k,np.arctan2(-u[1],u[0]),h])
    o=np.array(o); y=dem(o[:,0],o[:,1]).clip(0); a=np.stack([o[:,0]/4,o[:,1]/4,o[:,2]*10,o[:,3]*10,o[:,4]*1e4,o[:,5]*10,y*10,y*0],1).round().clip(-32767,32767).astype('<i2')
    open(OUT+'/skyline.bin','wb').write(gzip.compress(a.tobytes(),9)); print('skyline',len(a))
