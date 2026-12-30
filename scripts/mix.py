#!/usr/bin/env python3
"""mix.py <project> [--fade-in 5] [--fade-out 5] : builds music + sound effects from cues.json and mixes them under vo.wav."""
import sys,json,os,argparse,numpy as np,soundfile as sf
from scipy import signal
A=argparse.ArgumentParser(); A.add_argument('project'); A.add_argument('--fade-in',type=float); A.add_argument('--fade-out',type=float); A=A.parse_args()
P=A.project.rstrip('/')+'/'; Q=json.load(open(P+'cues.json')); SR=48000; vo,_=sf.read(P+Q.get('voice','vo.wav')); D=Q['duration']; N=int(D*SR); vo=np.pad(vo,(0,max(0,N-len(vo))))[:N]
SFX_LEVEL=Q.get('sfx_level',.30); MUSIC_LEVEL=Q.get('music_level',.20); FI=A.fade_in if A.fade_in is not None else Q.get('music_fade_in',5); FO=A.fade_out if A.fade_out is not None else Q.get('music_fade_out',5)
if FI+FO>D*.7: FI=FO=D*.25
R=np.random.default_rng(7); T=lambda d:np.arange(int(d*SR))/SR
def filt(x,k,f,o=2): return signal.sosfilt(signal.butter(o,np.array(f)/(SR/2),k,output='sos'),x)
nz=lambda d:R.standard_normal(int(d*SR))
def env(d,a,r,c=5): t=T(d); return np.minimum(1,t/max(a,1e-4))*np.exp(-c*np.maximum(0,t-a)/r)
def sweep(d,f0,f1): t=T(d); return np.sin(2*np.pi*np.cumsum(f0*(f1/f0)**(t/d))/SR)
def step(g=1,heavy=0): x=filt(nz(.16),'low',900 if heavy else 1500)*env(.16,.002,.05)*.8+sweep(.16,130 if heavy else 190,55)*env(.16,.002,.07)*(1.5 if heavy else .5); return x*g
def bell(f,d=1.4,b=1): t=T(d); return sum(a*np.sin(2*np.pi*f*m*t)*np.exp(-t*k/d*2.2) for m,a,k in[(1,1,2),(2.01,.45*b,3),(3.0,.22*b,4),(4.23,.13*b,6)])*np.minimum(1,t/.003)
def shimmer():
    o=np.zeros(int(1.6*SR))
    for i,m in enumerate([0,3,7,10,14,19]): b=bell(740*2**(m/12),1.0,.6)*.35; s=int(i*.055*SR); o[s:s+len(b)]+=b[:len(o)-s]
    return o
def slam():
    t=T(1.3); o=sweep(1.3,120,38)*env(1.3,.001,.22)*2.2+filt(nz(1.3),'low',2600)*env(1.3,.001,.06)*2.0
    for f in[183,264,411,597,833,1190,1720,2380,3310]: o+=np.sin(2*np.pi*f*t+R.random()*6)*np.exp(-t*(5+f/420))*.34
    return o
def beat(): a=sweep(.22,82,40)*env(.22,.006,.09); o=np.zeros(int(.5*SR)); o[:len(a)]+=a*1.4; s=int(.2*SR); o[s:s+len(a)]+=a*.9; return o
def gasp(d=.42): t=T(d)/d; return (filt(nz(d),'band',[700,1500])+filt(nz(d),'band',[2200,3600])*.7)*t**1.5*np.minimum(1,(1-t)/.08)*1.2
def tick(): return filt(nz(.05),'band',[1400,4200])*env(.05,.001,.012)
def alarm(d=.8): t=T(d); g=(np.sin(2*np.pi*17*t)>-.2).astype(float); g=np.convolve(g,np.ones(200)/200,'same'); return (np.sin(2*np.pi*2350*t)+.7*np.sin(2*np.pi*3130*t)+.35*np.sin(2*np.pi*4720*t))*g*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.02)
def sizzle(d=2.): t=T(d); c=(R.random(len(t))>.9985)*R.random(len(t))*9; return (filt(nz(d),'band',[3500,9000])*.35+filt(c,'band',[2000,8000]))*np.sin(np.pi*t/d)**.3
def drip(): return sweep(.16,700,1900)*env(.16,.004,.05)+sweep(.16,420,900)*env(.16,.03,.05)*.5
def boom(): t=T(2.2); return sweep(2.2,74,32)*env(2.2,.012,.9)*1.6+filt(nz(2.2),'low',240)*env(2.2,.01,.5)*.9
def paper(d=.35): t=T(d); m=np.interp(t,np.linspace(0,d,int(d/.02)+3),R.random(int(d/.02)+3)**2); return filt(nz(d),'band',[1500,8000])*m*np.sin(np.pi*t/d)**.6
def engine(d=2.): t=T(d); v=46+7*np.sin(2*np.pi*.7*t); ph=2*np.pi*np.cumsum(v)/SR; o=sum(np.sin(ph*k+k)/k**.8 for k in range(1,9))+filt(nz(d+.01)[:len(t)],'low',300)*1.5; return filt(o,'low',700)*np.minimum(1,t/.2)*np.minimum(1,(d-t)/.5)
def horn(): t=T(.52); o=sum(np.sign(np.sin(2*np.pi*f*t))*.4+np.sin(2*np.pi*f*t) for f in(349,440)); g=((t<.17)|((t>.24)&(t<.5))).astype(float); g=np.convolve(g,np.ones(500)/500,'same'); return filt(o*g,'low',2600)
def wind(d=2.): t=T(d); m=.5+.5*np.interp(t,np.linspace(0,d,int(d/.35)+3),R.random(int(d/.35)+3)); return (filt(nz(d+.01)[:len(t)],'band',[260,900])+.5*filt(nz(d+.01)[:len(t)],'band',[900,1700]))*m*np.sin(np.pi*np.clip(t/d,0,1))**.5
def zap(d=.7): t=T(d); g=(np.interp(t,np.linspace(0,d,int(d/.012)+3),R.random(int(d/.012)+3))>.45).astype(float); b=filt(np.sign(np.sin(2*np.pi*100*t))+.6*nz(d+.01)[:len(t)],'band',[900,7500]); return b*g*np.exp(-t*3.2/d)+filt(nz(d+.01)[:len(t)],'band',[2500,9000])*np.exp(-t*30)*1.4
FX=dict(wind=wind,zap=zap,engine=engine,horn=horn,alarm=alarm,sizzle=sizzle,drip=drip,boom=boom,paper=paper,step=step,shimmer=shimmer,slam=slam,beat=beat,gasp=gasp,tick=tick,bell=bell)
os.makedirs(P+'out',exist_ok=True)
sfx=np.zeros((N+SR*3,2))
def put(bus,t,x,g=1,pan=0):
    i=int(t*SR)
    if i<0: x=x[-i:]; i=0
    e=min(len(bus),i+len(x)); a=(pan+1)*np.pi/4; x=x if x.ndim==2 else np.stack([x,x],1); bus[i:e,0]+=x[:e-i,0]*g*np.cos(a)*1.414*.7; bus[i:e,1]+=x[:e-i,1]*g*np.sin(a)*1.414*.7
for c in Q['sfx']:
    if c['fx'] in FX:
        x=FX[c['fx']](*c.get('args',[])); x=x/max(1e-6,np.abs(x).max()); put(sfx,c['t'],x,c.get('g',.6),c.get('pan',0))
mus=np.zeros((N+SR*4,2)); hz=lambda m:440*2**((m-69)/12)
def pluck(m,d=.7): t=T(d);f=hz(m); return (np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)*np.exp(-t*9)+.25*np.sin(6*np.pi*f*t)*np.exp(-t*14))*np.exp(-t*5.2/d*.7)*np.minimum(1,t/.004)
def piano(m,d=2.4): t=T(d);f=hz(m); return sum(a*np.sin(2*np.pi*f*k*(1+.0004*k*k)*t)*np.exp(-t*(1.1+.7*k)) for k,a in[(1,1),(2,.5),(3,.26),(4,.13),(5,.07)])*np.minimum(1,t/.005)
def pad(ms,d):
    t=T(d); o=np.zeros(len(t))
    for m in ms:
        for dt in(-.06,.05): f=hz(m+dt); o+=sum(np.sin(2*np.pi*f*k*t+k)/k**1.8 for k in range(1,6))
    return filt(o,'low',1500)*np.sin(np.pi*np.clip(t/d,0,1))**.45*.22
def bass(m,d=.5): t=T(d);f=hz(m); return np.tanh(1.6*(np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t)))*np.minimum(1,t/.008)*np.exp(-t*2.6/d)
def kick_(): return sweep(.3,130,42)*env(.3,.002,.12)*1.3
def snap(): return filt(nz(.14),'band',[1300,4200])*env(.14,.001,.04)
def hat(): return filt(nz(.05),'high',7500)*env(.05,.001,.014)
INS=dict(pluck=pluck,piano=piano,bass=bass)
for s in Q['music']:
    b=60/s['bpm']; t0=s['start']; t1=s['end']; k=0; ch=s['chords']; bar=b*s.get('beats_per_chord',4)
    while t0+k*bar<t1-.05:
        c=ch[k%len(ch)]; t=t0+k*bar; left=min(bar,t1-t)
        if s.get('pad'): put(mus,t-.05,pad(c,left+.5),s['pad'])
        for j,(o,i,g) in enumerate(s.get('arp',[])):
            if t+o*b<t1-.03: put(mus,t+o*b+R.normal(0,.004),INS[s.get('lead','pluck')](c[i%len(c)]+12*(i//len(c))+s.get('oct',12)),g,(-.35,.35)[j%2])
        for o,i,g in s.get('bass',[]):
            if t+o*b<t1-.03: put(mus,t+o*b,bass(c[i]-12),g)
        for o,n in s.get('drums',[]):
            if t+o*b<t1-.03: put(mus,t+o*b,{'k':kick_,'s':snap,'h':hat}[n](),{'k':.9,'s':.45,'h':.2}[n],.15 if n=='h' else 0)
        k+=1
    f=int(Q.get('stop_fade',.3)*SR); i=min(int(t1*SR),len(mus)-f)
    if s.get('hard_stop'): mus[i:i+f]*=np.linspace(1,0,f)[:,None]; mus[i+f:]=0
mus=mus[:N]; sfx=sfx[:N]
def loud(x,q=.05):
    m=x if x.ndim==1 else x.mean(1); w=int(.05*SR); r=np.sqrt(np.maximum(0,np.convolve(m**2,np.ones(w)/w,'same'))); return np.sqrt((r[r>q*r.max()]**2).mean())
V=loud(vo); lv=signal.lfilter([1-np.exp(-1/(.09*SR))],[1,-np.exp(-1/(.09*SR))],np.abs(vo)); act=np.clip(lv/(V*.35),0,1); act=signal.lfilter([1-np.exp(-1/(.12*SR))],[1,-np.exp(-1/(.12*SR))],act)
vpk=np.percentile(np.abs(vo),99.5); sfx*=SFX_LEVEL*vpk/.7
if np.abs(mus).max()>0 and MUSIC_LEVEL>0:
    mus*=(1-.38*act)[:,None]; w=int(.05*SR); r=lambda a:np.sqrt(np.convolve(a**2,np.ones(w)/w,'same')[::w]); rv,rm=r(vo),r(mus.mean(1)); on=(rv>.05*rv.max())&(rm>.05*rm.max()); on=on if on.any() else rm>0
    mus*=MUSIC_LEVEL*np.sqrt((rv[on]**2).mean()/(rm[on]**2).mean())
    tt=np.arange(N)/SR; mus*=((np.sin(np.pi/2*np.clip(tt/FI,0,1)) if FI else np.ones(N))*(np.sin(np.pi/2*np.clip((D-tt)/FO,0,1)) if FO else 1))[:,None]
mx=vo[:,None]*np.ones(2)+sfx+mus; f=int(.18*SR); mx[-f:]*=np.linspace(1,0,f)[:,None]
pk=np.abs(mx).max(); mx=np.tanh(mx/.96)*.96 if pk>.9 else mx
sf.write(P+'out/mix.wav',mx,SR,subtype='PCM_16')
print('mix.wav ready:', D, 's')
