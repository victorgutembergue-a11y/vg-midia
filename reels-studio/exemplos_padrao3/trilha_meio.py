import numpy as np, wave
from scipy.signal import butter, sosfilt
SR=48000; rng=np.random.default_rng(9); fr=lambda f:f/30
def lp(x,fc): return sosfilt(butter(2,fc,'low',fs=SR,output='sos'),x)
def hp(x,fc): return sosfilt(butter(2,fc,'high',fs=SR,output='sos'),x)
def bp(x,a,b): return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def env(n,a,d):
    e=np.ones(n); na=max(1,int(a*SR)); e[:na]=np.linspace(0,1,na); e[na:]=np.exp(-np.linspace(0,1,n-na)*d); return e
nf=lambda m:440*2**((m-69)/12)
def bell(m,d=1.0): n=int(d*SR); t=np.arange(n)/SR; f=nf(m); return sum(a*np.sin(2*np.pi*f*k*t) for k,a in [(1,1),(2.76,.4),(5.4,.15)])*env(n,0.001,5)*0.18
def pluck(m,d=0.4): n=int(d*SR); t=np.arange(n)/SR; return lp(2*((nf(m)*t)%1)-1,2200)*env(n,0.001,10)*0.16
def epiano(m,d=0.8): n=int(d*SR); t=np.arange(n)/SR; f=nf(m); return (np.sin(2*np.pi*f*t+0.8*np.sin(2*np.pi*f*t))*env(n,0.002,4))*0.14
def kick(): n=int(0.35*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*np.cumsum(48+100*np.exp(-t*32))/SR)*env(n,0.001,8)*0.75
def snare(): n=int(0.2*SR); return hp(rng.standard_normal(n),1500)*env(n,0.001,18)*0.3
def hat(): n=int(0.04*SR); return hp(rng.standard_normal(n),7000)*env(n,0.0005,60)*0.12
def sleigh(): n=int(0.12*SR); return bp(rng.standard_normal(n),5000,11000)*env(n,0.002,20)*0.12
def bass(m,d): n=int(d*SR); t=np.arange(n)/SR; return np.tanh(np.sin(2*np.pi*nf(m)*t)*1.5)*env(n,0.005,2.5)*0.3
# sfx
def pop(f=900): n=int(0.1*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*np.cumsum(f*(1+0.6*np.exp(-t*60)))/SR)*env(n,0.001,22)*0.4
def tick(): n=int(0.025*SR); return hp(rng.standard_normal(n),3000)*env(n,0.0005,40)*0.25
def ding(): n=int(1.2*SR); t=np.arange(n)/SR; return sum(a*np.sin(2*np.pi*f*t) for f,a in [(1318,1),(2637,.35)])*env(n,0.002,5)*0.28
def whoosh(d=0.5): n=int(d*SR); t=np.linspace(0,1,n); return bp(rng.standard_normal(n),300,6000)*np.sin(np.pi*t)**2*0.5
def register():
    n=int(0.9*SR); t=np.arange(n)/SR
    return sum(np.sin(2*np.pi*f*t)*a for f,a in [(2200,1),(3300,.5)])*env(n,0.002,6)*0.28+hp(rng.standard_normal(n),2000)*env(n,0.001,60)*0.4
def impact(): n=int(1.0*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*np.cumsum(40+110*np.exp(-t*8))/SR)*env(n,0.002,4)*0.8
def firework():
    n=int(1.4*SR); t=np.arange(n)/SR; whistle=np.sin(2*np.pi*np.cumsum(900+1400*t)/SR)*np.clip(1-t/0.5,0,1)*0.12
    boom=lp(rng.standard_normal(n),900)*np.exp(-np.clip(t-0.55,0,None)*6)*(t>0.55)*0.8
    crackle=np.zeros(n); idx=rng.integers(int(0.6*SR),n,180); crackle[idx]=rng.standard_normal(180)*0.4
    return whistle+boom+hp(crackle,3000)
def paper(): n=int(0.18*SR); return bp(rng.standard_normal(n),1500,7000)*env(n,0.005,14)*0.4
def render(name,DUR,BPM,prog,mel,inst,extra,sfx):
    N=int(DUR*SR); mus=np.zeros(N); fx=np.zeros(N)
    def add(buf,s,t,g=1):
        i=int(t*SR)
        if 0<=i<N: s=s[:N-i]*g; buf[i:i+len(s)]+=s
    BEAT=60/BPM; t=0.0; b=0
    while t<DUR:
        ci=b%len(prog)
        add(mus,bass(prog[ci],BEAT*3.6),t,1)
        for k in range(8):
            tt=t+k*BEAT/2
            if tt>=DUR: break
            add(mus,inst(mel[ci][k]),tt,1)
            if k in (0,4): add(mus,kick(),tt,0.8)
            if k in (2,6): add(mus,snare(),tt,0.9)
            add(mus,hat(),tt,0.8)
            if extra: add(mus,extra(),tt+BEAT/4,1)
        t+=BEAT*4; b+=1
    for kind,f,g in sfx: add(fx,{'pop':pop,'tick':tick,'ding':ding,'whoosh':whoosh,'register':register,'impact':impact,'firework':firework,'paper':paper}[kind](),fr(f),g)
    fade=np.ones(N); fl=int(2*SR); fade[-fl:]=np.linspace(1,0,fl); mus*=fade
    mus=mus/np.sqrt((mus[int(3*SR):int(20*SR)]**2).mean())*0.12
    lvl=np.abs(fx); k=int(0.03*SR); duck=1-0.3*np.clip(np.convolve(lvl,np.ones(k)/k,'same')/0.15,0,1)
    fin=np.tanh((mus*duck+fx*0.7)*1.1); fin=fin/np.abs(fin).max()*0.88
    with wave.open(name,'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.stack([fin,fin],1)*32767).astype(np.int16).tobytes())
cuts=[105,285,465,645,825,990]
sfxA=[('pop',2,.6),('pop',45,.5)]+[('whoosh',c-8,.6) for c in cuts]+[('tick',113+k,.5) for k in range(0,36,3)]+[('ding',150,.6)]
sfxA+=[('tick',291+k,.5) for k in range(0,30,3)]+[('pop',485,.5),('pop',505,.5),('register',555,.8),('impact',675,.9),('pop',715,.5),('ding',895,.5),('pop',1014,.7)]
render('trilha_ceia.wav',36,118,[45,41,48,43],[[76,79,81,79,76,72,74,76],[72,76,77,76,72,69,72,74],[72,76,79,76,74,72,71,72],[74,71,67,71,74,77,76,74]],bell,sleigh,sfxA)
cutsB=[120,390,600,810,930]
sfxB=[('firework',0,.9),('impact',50,.7)]+[('whoosh',c-8,.6) for c in cutsB]+[('paper',x,.8) for x in (170,205,240,275)]+[('pop',x+2,.4) for x in (170,205,240,275)]
sfxB+=[('tick',405+k,.5) for k in range(0,45,3)]+[('impact',450,.6),('ding',675,.6),('pop',954,.7)]
render('trilha_janeiro.wav',34,96,[50,45,47,43],[[74,77,81,77,74,72,74,77],[69,72,76,72,69,67,69,72],[71,74,78,74,71,69,71,74],[67,71,74,71,67,66,67,71]],epiano,None,sfxB)
print('ok')
