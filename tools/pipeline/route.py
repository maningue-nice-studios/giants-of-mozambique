# The line she flies: a closed loop from Inhambane airport, north past Tofo with the sea in the right-hand window,
# south again outside the surf with the beach in it, and home across the bay.
import sys,os,json; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from common import *
from demlib import dem
from scipy import ndimage as ni
from scipy.interpolate import CubicSpline
s=np.load('out/sdf32.npy'); r=32; g=ni.gaussian_filter(s,9); gz,gx=np.gradient(g)
def S(p,a=g): return ni.map_coordinates(a,[(p[:,1]-Z0)/r-.5,(p[:,0]-X0)/r-.5],order=1,mode='nearest')
# runway 16/34 of Inhambane (OpenStreetMap), take-off and landing both towards the south-east
A,B=np.array(w(-23.8707789,35.4047292)),np.array(w(-23.8822709,35.4122969)); d=(B-A)/np.linalg.norm(B-A)
# lat, lon, metres inland of the shore (negative: out at sea), pull towards that line (0: exactly here), leg mark
WP=[(-23.8960,35.4255,0,0),(-23.9010,35.4620,0,0),(-23.9030,35.5000,0,0),(-23.8985,35.5270,120,.3),(-23.8850,35.5430,150,1),(-23.8750,35.5510,150,1),(-23.8650,35.5525,170,1),(-23.8560,35.5490,170,1),(-23.8500,35.5425,150,1),(-23.8350,35.5380,150,1),(-23.8150,35.5375,150,1),(-23.8010,35.5365,150,1),(-23.7955,35.5290,150,1),(-23.7925,35.5170,150,1),(-23.7860,35.5010,150,1),(-23.7830,35.4900,150,1),'turn0',
 (-23.7745,35.4800,0,0),(-23.7690,35.4870,0,0),(-23.7740,35.4970,-700,.5),'turn1',(-23.7810,35.5130,-750,1),(-23.7840,35.5300,-750,1),(-23.7860,35.5430,-750,1),(-23.7950,35.5465,-750,1),(-23.8150,35.5450,-750,1),(-23.8350,35.5470,-750,1),(-23.8450,35.5520,-700,1),(-23.8560,35.5600,-700,1),(-23.8700,35.5610,-650,1),(-23.8850,35.5530,-650,1),(-23.9000,35.5450,-650,1),(-23.9200,35.5350,-650,1),(-23.9500,35.5250,-650,1),(-23.9750,35.5080,-650,1),(-23.9950,35.5010,-650,1),
 (-24.0090,35.4960,0,0),(-24.0130,35.4860,0,0),(-24.0060,35.4790,0,0),(-23.9920,35.4830,250,.4),(-23.9700,35.4940,250,1),(-23.9450,35.5080,250,1),(-23.9250,35.5190,0,0),(-23.9080,35.5130,0,0),(-23.8900,35.4970,0,0),(-23.8700,35.4830,0,0),(-23.8500,35.4730,0,0),(-23.8300,35.4660,0,0),(-23.8120,35.4530,0,0),(-23.7990,35.4380,0,0),(-23.8000,35.4210,0,0),(-23.8150,35.4080,0,0),(-23.8350,35.3950,0,0),(-23.8480,35.3830,0,0),(-23.8565,35.3830,0,0)]
marks={}; W=[]; 
for q in WP:
    if isinstance(q,str): marks[q]=len(W)-1
    else: W.append(q)
P=np.array([w(a,b) for a,b,_,_ in W]); off=np.array([q[2] for q in W],float); k=np.array([q[3] for q in W],float)
P=np.vstack([A+d*np.arange(45,2300,100)[:,None],P,A-d*np.arange(1900,-1,-100)[:,None] if 0 else A-d*np.array([1500,1000,500,0])[:,None]]); n0=len(np.arange(45,2300,100)); off=np.r_[np.zeros(n0),off,np.zeros(4)]; k=np.r_[np.zeros(n0),k,np.zeros(4)]
P=np.vstack([P,A+d*np.arange(100,1300,100)[:,None]]); off=np.r_[off,np.zeros(12)]; k=np.r_[k,np.zeros(12)]
t=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]; tt=np.arange(0,t[-1],100.); p=CubicSpline(t,P)(tt); p0=p.copy(); kk=np.interp(tt,t,k); oo=np.interp(tt,t,off); M={m:t[n0+i]/100 for m,i in marks.items()}
idx=np.arange(len(p)).astype(float); fix=(tt<2200)|(tt>t[-1]-2700)
for it in range(260):
    e=np.clip(oo-S(p),-120,120); G=np.stack([S(p,gx),S(p,gz)],1); G/=np.linalg.norm(G,axis=1)[:,None]+1e-6; q=p+G*(e*kk*.22)[:,None]; H0=np.stack([np.interp(idx,np.arange(len(p0)),p0[:,j]) for j in(0,1)],1); q=q+(H0-q)*(.35*(1-kk)+.04)[:,None]; q=ni.gaussian_filter1d(q,2. if it<220 else 3.,axis=0,mode='nearest'); q[fix]=p[fix]; p=q
    l=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]; n=np.linspace(0,l[-1],int(round(l[-1]/100))+1); f=lambda a:np.interp(n,l,a); fx=f(fix.astype(float))>.99; kk,oo,idx=f(kk),f(oo),f(idx); p=np.stack([f(p[:,0]),f(p[:,1])],1); fix=fx
L=p; h=np.unwrap(np.arctan2(*np.diff(L,axis=0).T)); c=np.abs(ni.gaussian_filter1d(np.diff(h),2))/100; print(len(L)/10,'km, min radius',1/c.max(),'at',c.argmax()/10)
iA,iB=[int(np.abs(idx-M[m]).argmin()) for m in('turn0','turn1')]
D=np.maximum(dem(L[:,0],L[:,1]),0); K=np.arange(len(L)); hi=np.max([dem(L[:,0]+math.cos(q)*r_,L[:,1]+math.sin(q)*r_) for q in np.linspace(0,6.283,13)[:-1] for r_ in(120,260)],axis=0)
base=150+25*np.sin(K/47.)+15*np.sin(K/19.+1); alt=np.maximum(base,hi+85); alt=ni.gaussian_filter1d(ni.maximum_filter1d(alt,9),12)
g0,g1=np.median(D[:12]),np.median(D[-14:]); N=len(L); u=N-1-K
alt=np.minimum(alt,np.where(K<110,g0+1.8+np.interp(K,[0,7,12,20,42,80],[0,0,10,60,140,260]),9e9)); alt=np.minimum(alt,np.where(u<110,g1+1.8+np.interp(u,[0,13,18,30,60,110],[0,0,14,60,140,260]),9e9)); y=ni.gaussian_filter1d(alt,2.5); a=np.clip((np.minimum(K,u)-8)/5,0,1); alt=alt*(1-a)+y*a
print('legs',iA,iB,'of',N,'alt',np.percentile(alt,[5,50,95]),'clearance',(alt-D)[60:-70].min()); L3=np.c_[L,alt]; np.save('out/loop.npy',L3)
json.dump(dict(step=100,turn=[iA,iB],p=[[round(float(v),1) for v in q] for q in L3]),open(OUT+'/route.json','w'),separators=(',',':'))
from PIL import Image,ImageDraw
im=Image.fromarray(np.where(s>0,200,60).astype('u1')).convert('RGB'); DR=ImageDraw.Draw(im); DR.line([((x-X0)/32,(z-Z0)/32) for x,z in L],fill=(255,60,0),width=2)
for q in range(0,N,50): x,z=L[q]; DR.text(((x-X0)/32,(z-Z0)/32),str(q//10),fill=(255,230,0))
a=w(-23.74,35.36);b=w(-24.03,35.58); im.crop((int((a[0]-X0)/32),int((a[1]-Z0)/32),int((b[0]-X0)/32),int((b[1]-Z0)/32))).resize((1000,1400)).save('shots/route.png')
