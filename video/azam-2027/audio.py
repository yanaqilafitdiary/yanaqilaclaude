# muzik + kesan bunyi asli (dijana sendiri) + suara. python audio.py vo.wav out.wav
import numpy as np,sys,soundfile as sf
SR=48000;D=35.4;N=int(SR*D);rng=np.random.default_rng(7);mus=np.zeros((N,2));fx=np.zeros((N,2))
def add(b,s,t,v=1,p=0):
    i=int(t*SR);s=s[:max(0,N-i)];b[i:i+len(s),0]+=s*v*np.cos((p+1)*np.pi/4)*1.414;b[i:i+len(s),1]+=s*v*np.sin((p+1)*np.pi/4)*1.414
T=lambda d:np.arange(int(d*SR))/SR
f=lambda m:440*2**((m-69)/12)
def pluck(m,d=.7):t=T(d);return (np.sin(2*np.pi*f(m)*t)+.5*np.sin(4*np.pi*f(m)*t)*np.exp(-9*t)+.18*np.sin(6*np.pi*f(m)*t)*np.exp(-16*t))*np.exp(-6.5*t)*np.minimum(1,t/.004)
def bell(m,d=1.4):t=T(d);return sum(a*np.sin(2*np.pi*f(m)*r*t)*np.exp(-k*t) for r,a,k in((1,1,4),(2.01,.4,6),(3.02,.2,10)))*np.minimum(1,t/.003)
def noise(d,lo,hi):
    n=int(d*SR);F=np.fft.rfft(rng.normal(size=n));q=np.fft.rfftfreq(n,1/SR);F*=np.exp(-((np.log(q+1)-np.log((lo*hi)**.5))/np.log(hi/lo)*2)**2);x=np.fft.irfft(F,n);return x/np.abs(x).max()
def whoosh(d=.4,lo=400,hi=3500):t=T(d);return noise(d,lo,hi)*np.sin(np.pi*t/d)**2
def pop(a=420,b=900,d=.12):t=T(d);return np.sin(2*np.pi*np.cumsum(a+(b-a)*t/d)/SR)*np.exp(-24*t)*np.minimum(1,t/.003)
def pap(d=.09):t=T(d);return noise(d,900,6000)*np.exp(-50*t)*np.minimum(1,t/.002)+.7*np.sin(2*np.pi*150*t)*np.exp(-45*t)
def thud():t=T(.3);return np.sin(2*np.pi*(62*t+3*(1-np.exp(-30*t))))*np.exp(-13*t)+.35*noise(.3,300,3000)*np.exp(-45*t)
def rip(d=.36):t=T(d);return noise(d,1200,9000)*(.35+.65*(rng.random(int(d*90)+1).repeat(SR//90+1)[:len(t)]))*np.sin(np.pi*t/d)**.7
def snip():
    t=T(.07);a=noise(.07,3000,12000)*np.exp(-60*t);return np.concatenate([a*.6,np.zeros(int(.07*SR)),a])
# muzik ceria 116 bpm
B=60/116;C=[[60,64,67,72],[57,60,64,69],[65,69,72,77],[55,59,62,67]];t=.02;i=0
while t<33.9:
    c=C[i%4];quiet=6.8<t<10 or t<2.0
    for k,n in enumerate([0,2,1,3,2,1,3,2]):add(mus,pluck(c[n]+12),t+k*B/2,.13 if k%2==0 else .09,(-.35,.35)[k%2])
    add(mus,pluck(c[0]-12,1.1),t,.24);add(mus,pluck(c[2]-12,.9),t+2*B,.17)
    if not quiet:
        for k in range(4):
            add(mus,noise(.04,6000,12000)*np.exp(-90*T(.04)),t+(k+.5)*B,.05,.25)
            if k%2:add(mus,noise(.11,1200,5000)*np.exp(-38*T(.11)),t+k*B,.075)
            else:q=T(.2);add(mus,np.sin(2*np.pi*(55*q+2*(1-np.exp(-30*q))))*np.exp(-17*q),t+k*B,.24)
    if i%4==3:
        for k,m in enumerate((79,76,79)):add(mus,bell(m+5,.8),t+(2+k*.5)*B,.035,.4)
    t+=4*B;i+=1
for m in(60,64,67,72,76):add(mus,bell(m+12,1.4),33.95,.05)
mus*=np.minimum(1,(D-np.arange(N)/SR)/.7)[:,None]
# kesan bunyi ikut animasi
add(fx,rip(.3),0,.3);add(fx,pop(300,800),.02,.3)
for x in[.12,.42,.66,.90,1.1,1.32,1.52,5.50,7.12,7.44,8.18,8.30,11.78,12.24,13.2,17.42,18.70,19.14,21.9,22.08,23.62,23.84,26.02,26.28,26.72,28.44,28.72,28.98,29.24,30.96,31.22,31.48,14.58,6.12,32.62,32.95]:add(fx,pap(),x-.02,.30,rng.uniform(-.3,.3))
for x,n,d in[(4.88,5,.075),(13.74,7,.05),(18.9,4,.05),(24.0,5,.05),(27.0,6,.045),(31.76,9,.05)]:
    for k in range(n):add(fx,pap(.06),x+k*d-.02,.2,-.4+.8*k/n)
for x in(2.28,5.86,8.46,12.48,27.0,31.78):add(fx,thud(),x-.01,.42)
for x in(10.70,16.10,20.70):add(fx,pop(380,1000),x,.32);add(fx,bell(84,.9),x+.03,.06)
for x in(3.68,6.82,10.38,15.62,20.28,25.5,27.96):add(fx,rip(.34),x,.26)
add(fx,snip(),2.86,.6);add(fx,whoosh(.4),4.1,.12);add(fx,thud(),3.95,.2)
for x in(4.5,5.0,6.2):add(fx,pop(700,420,.14),x,.13)
for a,b in((7.05,8.1),(8.46,8.9)):
    t=T(b-a);r=(np.sin(2*np.pi*2093*t)+.6*np.sin(2*np.pi*2637*t))*(np.sin(2*np.pi*17*t)>0)*np.minimum(1,(b-a-t)/.05);add(fx,r,a,.028)
add(fx,pop(),11.45,.25);add(fx,whoosh(.3),12.75,.2)
for x,m in((13.2,79),(13.44,83),(13.74,86)):add(fx,bell(m),x,.07)
for k in range(7):add(fx,pop(500+k*70,900+k*90,.09),17.12+k*.1,.13)
for x in(12.5,17.98,22.62):add(fx,whoosh(.22,1500,8000),x,.16)
add(fx,whoosh(.6,250,1200),18.2,.12)
for x in(18.42,18.78,19.12,19.46):add(fx,pop(260,720,.2),x,.24)
for x in(18.78,19.12,19.46):add(fx,bell(84),x,.05)
add(fx,whoosh(.4),21.05,.16);add(fx,whoosh(.8,200,1200),21.95,.16);add(fx,whoosh(.28),23.03,.2);add(fx,thud(),23.25,.22)
t=T(.56);add(fx,np.sin(2*np.pi*np.cumsum(1100-650*t/.56)/SR)*np.sin(np.pi*t/.56),23.84,.045)
add(fx,bell(91),24.2,.08);add(fx,bell(95),24.28,.06)
for k,x in enumerate((25.85,26.35,26.95)):add(fx,pop(260,720,.2),x,.22);add(fx,bell(79+k*4),x+.32,.06)
for k in range(4):add(fx,pap(),28.14+k*.17,.26,(-.5,.5)[k%2])
for x in np.arange(30.02,31.3,.075):add(fx,noise(.02,2500,8000)*np.exp(-160*T(.02)),x,.1)
add(fx,whoosh(.25),30.7,.14);add(fx,pop(500,1200),31.35,.2)
for k,m in enumerate((76,79,84,88,91)):add(fx,bell(m),31.85+k*.07,.06,-.5+k*.25)
v,_=sf.read(sys.argv[1]);v=v if v.ndim==1 else v[:,0];v=np.pad(v,(0,max(0,N-len(v))))[:N]
# muzik turun bila bercakap
e=np.sqrt(np.convolve(v**2,np.ones(4800)/4800,'same'));n=int(.18*SR);g=np.convolve((e>.02).astype(float),np.ones(n)/n,'same')
rms=lambda x:np.sqrt((x**2).mean());vr=rms(v[np.abs(e)>.02])
mus*=vr*10**(-10.5/20)/rms(mus);mus*=(1-.52*g)[:,None];fx*=vr*1.35/np.abs(fx).max()
s=e>.02;db=lambda x:round(20*np.log10(rms(x)),1);print('masa bercakap: suara',db(v[s]),'muzik',db(mus[s]),'kesan',db(fx[s]),'| masa senyap: muzik',db(mus[~s]),'kesan',db(fx[~s]))
m=mus+fx+v[:,None];k=np.abs(m).max();print('puncak',k);m=np.tanh(m*1.02)/np.tanh(1.02) if k>1 else m
sf.write(sys.argv[2],m*.95/max(np.abs(m).max(),.95),SR)
