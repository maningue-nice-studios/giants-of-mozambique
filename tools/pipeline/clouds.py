"""Takes the clouds off the open sea in the far sheet: far.webp and the land in farx.webp. Run after fine.py and before bay.py; only for a flight whose place file sets CLOUDS, the metres from the coast beyond which nothing white can be sand."""
import json
from PIL import Image
import numpy as np, scipy.ndimage as ni
from common import *
if getattr(D,'CLOUDS',0):
    c=np.asarray(Image.open(OUT+'/far.webp').convert('RGB')).astype('f4'); x=np.asarray(Image.open(OUT+'/farx.webp').convert('RGB')).copy(); n=c.shape[0]; P=(json.load(open(OUT+'/index.json'))['far']['w']-1)*json.load(open(OUT+'/index.json'))['far']['step']/n
    land=x[...,0]>128; lab,k=ni.label(land); size=np.bincount(lab.ravel()); real=(size>20e6/P/P)[lab]&land   # clouds are small or lie far out
    coast=np.array([np.flatnonzero(r[:int(n*.62)]).max(initial=0) for r in real]); coast=ni.maximum_filter1d(coast,401); col=np.arange(n)[None]; out=ni.gaussian_filter1d(coast.astype("f4"),60)[:,None]+D.CLOUDS/P; k=np.clip((col-out)/40,0,1)
    dark=ni.gaussian_filter(ni.percentile_filter(c[::8,::8],10,(25,25,1)),(6,6,0)); dark=np.stack([np.asarray(Image.fromarray(dark[...,i]).resize((n,n),Image.BICUBIC)) for i in range(3)],-1); far=np.minimum(dark,np.array([24,56,96],'f4')*1.0)
    c=c*(1-k[...,None])+far*k[...,None]; sea=(k>.5); Image.fromarray(c.clip(0,255).astype('u1')).save(OUT+'/far.webp',quality=80,method=6)
    x[sea&(x[...,0]>0)]=[0,255,0] if x[...,1].max()==255 else x[0,-1]; Image.fromarray(x).save(OUT+'/farx.webp',lossless=True,method=6); print('sea cleared',round(float(sea.mean()),2))
