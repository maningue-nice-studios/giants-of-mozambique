# The line she flies: from the runway of the place round to the same runway, or to another one where the place has a LANDING. Its waypoints are in places/.
import sys,os,json; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from common import *
from demlib import dem
from scipy import ndimage as ni
from scipy.interpolate import CubicSpline
s=np.load('out/sdf32.npy'); r=32; g=ni.gaussian_filter(s,9); gz,gx=np.gradient(g)
def S(p,a=g): return ni.map_coordinates(a,[(p[:,1]-Z0)/r-.5,(p[:,0]-X0)/r-.5],order=1,mode='nearest')
A,B=[np.array(p) if D.WORLD else np.array(w(*p)) for p in D.RUNWAY]; d=(B-A)/np.linalg.norm(B-A); WP=D.WP
A2,d2,roll=A,d,1300 # where she touches down, which way, and how much of the line is on the ground
if hasattr(D,'LANDING'): A2,B2=[np.array(p,float) for p in D.LANDING]; n2=np.linalg.norm(B2-A2); d2=(B2-A2)/n2; roll=int(round((n2+100)/100))*100 # a short field: down just behind its near end, and the last 250 m of the line are never flown
marks={}; W=[]; 
for q in WP:
    if isinstance(q,str): marks[q]=len(W)-1
    else: W.append(q)
P=np.array([(a,b) if D.WORLD else w(a,b) for a,b,_,_ in W]); off=np.array([q[2] for q in W],float); k=np.array([q[3] for q in W],float)
P=np.vstack([A+d*np.arange(45,2300,100)[:,None],P,A2-d2*np.array([1500,1000,500,0])[:,None]]); n0=len(np.arange(45,2300,100)); off=np.r_[np.zeros(n0),off,np.zeros(4)]; k=np.r_[np.zeros(n0),k,np.zeros(4)]
run=np.arange(100,roll+(100 if hasattr(D,'LANDING') else 0),100); P=np.vstack([P,A2+d2*run[:,None]]); off=np.r_[off,np.zeros(len(run))]; k=np.r_[k,np.zeros(len(run))]
t=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]; tt=np.arange(0,t[-1],100.); p=CubicSpline(t,P)(tt); p0=p.copy(); kk=np.interp(tt,t,k); oo=np.interp(tt,t,off); M={m:t[n0+i]/100 for m,i in marks.items()}
idx=np.arange(len(p)).astype(float); fix=(tt<2200)|(tt>t[-1]-1400-roll)
for it in range(260):
    e=np.clip(oo-S(p),-120,120); G=np.stack([S(p,gx),S(p,gz)],1); G/=np.linalg.norm(G,axis=1)[:,None]+1e-6; q=p+G*(e*kk*.22)[:,None]; H0=np.stack([np.interp(idx,np.arange(len(p0)),p0[:,j]) for j in(0,1)],1); q=q+(H0-q)*(.35*(1-kk)+.04)[:,None]; q=ni.gaussian_filter1d(q,2. if it<220 else getattr(D,'SIGMA',3.),axis=0,mode='nearest'); q[fix]=p[fix]; p=q
    l=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]; n=np.linspace(0,l[-1],int(round(l[-1]/100))+1); f=lambda a:np.interp(n,l,a); fx=f(fix.astype(float))>.99; kk,oo,idx=f(kk),f(oo),f(idx); p=np.stack([f(p[:,0]),f(p[:,1])],1); fix=fx
L=p; h=np.unwrap(np.arctan2(*np.diff(L,axis=0).T)); c=np.abs(ni.gaussian_filter1d(np.diff(h),2))/100; print(len(L)/10,'km, min radius',1/c.max(),'at',c.argmax()/10)
iA,iB=[int(np.abs(idx-M[m]).argmin()) for m in('turn0','turn1')]
G0=np.maximum(dem(L[:,0],L[:,1]),0); K=np.arange(len(L)); cl,near_,wide_,soft_=getattr(D,'CLEAR_BY',(85,(120,260),9,12)) # how far above the ground, how far to either side that counts, and how smoothly she climbs
hi=np.max([dem(L[:,0]+math.cos(q)*r_,L[:,1]+math.sin(q)*r_) for q in np.linspace(0,6.283,13)[:-1] for r_ in near_],axis=0)
for x_,z_,R_,y_ in getattr(D,'HIGH',[]): hi=np.where(np.hypot(L[:,0]-x_,L[:,1]-z_)<R_,np.maximum(hi,y_-cl),hi) # places she wants to look at from above: (x, z, how far round them, how high)
base=150+25*np.sin(K/47.)+15*np.sin(K/19.+1); alt=np.maximum(base,hi+cl); alt=ni.gaussian_filter1d(ni.maximum_filter1d(alt,wide_),soft_)
if hasattr(D,'CLEAR_BY'):
    for _ in range(12): alt=alt+ni.gaussian_filter1d(ni.maximum_filter1d(np.maximum(G0+cl+8-alt,0),7),3) # close to the ground, but never into a ridge
g0,g1=np.median(G0[:12]),getattr(D,'LANDING_Y',np.median(G0[-roll//100-1:])); # the heights of the two fields; LANDING_Y where the 8 m ground of the game stands higher than the 32 m one here
N=len(L); u=N-1-K
if hasattr(D,'SLOPE'): g0=g1=np.interp((L-A)@d,*np.array(D.SLOPE,float).T)+.5 # a strip that is not level: (metres from its near end, height), as the game has them; the same strip both ways
if hasattr(D,'LANDING_SLOPE'): g1=np.interp((L-A2)@d2,*np.array(D.LANDING_SLOPE,float).T)+.5 # and the other strip, where she lands on another one
alt=np.minimum(alt,np.where(K<110,g0+1.8+np.interp(K,[0,7,12,20,42,80,109],[0,0,10,60,140,260,getattr(D,'CLIMB',260)]),9e9)); alt=np.minimum(alt,np.where(u<110,g1+1.8+np.interp(u,[0,q0:=roll/100,q0+5,q0+17,q0+47,q0+97],[0,0,14,60,140,260]),9e9)); y=ni.gaussian_filter1d(alt,2.5); a=np.clip((np.minimum(K,u)-8)/5,0,1); alt=alt*(1-a)+y*a
print('legs',iA,iB,'of',N,'alt',np.percentile(alt,[5,50,95]),'clearance',(alt-G0)[60:-70].min()); L3=np.c_[L,alt]; np.save('out/loop.npy',L3)
json.dump(dict(step=100,turn=[iA,iB],p=[[round(float(v),1) for v in q] for q in L3]),open(OUT+'/route.json','w'),separators=(',',':'))
from PIL import Image,ImageDraw
im=Image.fromarray(np.where(s>0,200,60).astype('u1')).convert('RGB'); DR=ImageDraw.Draw(im); DR.line([((x-X0)/32,(z-Z0)/32) for x,z in L],fill=(255,60,0),width=2)
for q in range(0,N,50): x,z=L[q]; DR.text(((x-X0)/32,(z-Z0)/32),str(q//10),fill=(255,230,0))
a,b=(D.VIEW[:2],D.VIEW[2:]) if D.WORLD else (w(*D.VIEW[:2]),w(*D.VIEW[2:])); im.crop((int((a[0]-X0)/32),int((a[1]-Z0)/32),int((b[0]-X0)/32),int((b[1]-Z0)/32))).save('shots/route.png')
