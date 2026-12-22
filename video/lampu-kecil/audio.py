# Muzik + kesan bunyi asli (dijana sendiri, tiada isu hak cipta). python3 audio.py out.wav [--sfx]
import numpy as np,sys,wave
SR=48000;D=43;N=SR*D;rng=np.random.default_rng(4)
mus=np.zeros((N,2));fx=np.zeros((N,2))
def add(b,s,t,v=1,pan=0):
    i=int(t*SR);s=s[:max(0,N-i)];b[i:i+len(s),0]+=s*v*np.cos((pan+1)*np.pi/4)*1.414;b[i:i+len(s),1]+=s*v*np.sin((pan+1)*np.pi/4)*1.414
T=lambda d:np.arange(int(d*SR))/SR
f=lambda m:440*2**((m-69)/12)
def pluck(m,d=1.8):
    t=T(d);return (np.sin(2*np.pi*f(m)*t)+.35*np.sin(4*np.pi*f(m)*t)*np.exp(-5*t)+.12*np.sin(8*np.pi*f(m)*t)*np.exp(-11*t))*np.exp(-3*t)*np.minimum(1,t/.006)
def pad(m,d):
    t=T(d);e=np.minimum(1,t/.7)*np.minimum(1,(d-t)/.7);return sum(np.sin(2*np.pi*f(m)*(1+k)*t+k*50) for k in(-.0025,0,.0025))/3*e
def noise(d,lo,hi):
    n=int(d*SR);F=np.fft.rfft(rng.normal(size=n));q=np.fft.rfftfreq(n,1/SR);F*=np.exp(-((np.log(q+1)-np.log((lo*hi)**.5))/np.log(hi/lo)*2)**2);x=np.fft.irfft(F,n);return x/np.abs(x).max()
def whoosh(d=.6):t=T(d);return noise(d,300,2600)*np.sin(np.pi*t/d)**2
def pop(a=420,b=900,d=.13):t=T(d);return np.sin(2*np.pi*np.cumsum(a+(b-a)*t/d)/SR)*np.exp(-24*t)*np.minimum(1,t/.003)
def bell(m,d=2):t=T(d);return sum(a*np.sin(2*np.pi*f(m)*r*t)*np.exp(-k*t) for r,a,k in((1,1,2.6),(2.01,.45,4),(3.02,.2,7)))*np.minimum(1,t/.003)
# muzik: sayu -> sunyi -> cerah
B=60/84;bar=4*B
A=[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]];C=[[53,57,60,64],[55,59,62,67],[52,55,59,64],[57,60,64,67]]
t=0;i=0
while t<9.2:
    c=A[i%4];d=min(bar,9.4-t)
    for m in c:add(mus,pad(m,d+.5),t,.05)
    for k,n in enumerate([0,2,1,3]):add(mus,pluck(c[n]+12),t+k*B,.10,(-.3,.3)[k%2]) if t+k*B<9.1 else None
    t+=bar;i+=1
for m in(45,52,57):add(mus,pad(m,6.2),9.2,.07)
t=17.7;i=0
while t<41.2:
    c=C[i%4]
    for m in c:add(mus,pad(m,bar+.5),t,.055)
    add(mus,pluck(c[0]-12,2.2),t,.20);add(mus,pluck(c[0]-12,1.4),t+2.5*B,.12)
    for k,n in enumerate([0,2,3,1,2,3,1,2]):add(mus,pluck(c[n]+12,1.3),t+k*B/2,.10 if k%2 else .13,(-.35,.35)[k%2])
    if t>20.5:
        for k in range(4):add(mus,noise(.05,5000,11000)*np.exp(-70*T(.05)),t+(k+.5)*B,.045,.2);
        for k in(0,2):q=T(.22);add(mus,np.sin(2*np.pi*(52*q+2.2*(1-np.exp(-30*q))))*np.exp(-15*q),t+k*B,.24)
    t+=bar;i+=1
for m in(60,64,67,72):add(mus,bell(m+12,1.9),41.05,.05)
mus*=np.minimum(1,(D-np.arange(N)/SR)/1.2)[:,None]
# kesan bunyi ikut animasi
for x in(4.4,29.9,35.1):add(fx,whoosh(),x-.25,.16)
add(fx,whoosh(.4),1.1,.10);add(fx,pop(),2.2,.28)
for x,a in((4.55,520),(6.05,440),(7.45,340)):add(fx,pop(a,a*1.7),x,.28)
q=T(.55);add(fx,noise(.55,1800,9000)*np.minimum(1,q/.03)*np.exp(-6*q),9.3,.32)
q=T(3.7);add(fx,noise(3.7,150,700)*(.6+.4*np.sin(q*21))*np.minimum(1,(3.7-q)/.5),9.7,.05)
q=T(.5);add(fx,noise(.5,200,1500)*np.exp(-9*q),13.3,.35)
add(fx,bell(79),15.5,.11);add(fx,whoosh(1.7),17.6,.2)
for k,m in enumerate((74,79,83,86,91)):add(fx,bell(m),17.9+k*.09,.075,(-.5+k*.25))
for k,x in enumerate((21,23.9,26.8)):
    add(fx,pop(),x,.26);add(fx,bell((79,83,86)[k]),x+.2,.08);add(fx,pop(700,1300),x+1.4,.2)
for x in(38.0,38.13,38.26):add(fx,noise(.03,1500,5000)*np.exp(-90*T(.03)),x,.25)
add(fx,pop(500,1200),38.85,.3);add(fx,whoosh(.35),39.7,.12)
for k,m in enumerate((81,86,90)):add(fx,bell(m),39.95+k*.1,.07)
def rev(x):
    o=x.copy()
    for d,g in((.031,.28),(.067,.2),(.113,.15),(.181,.1),(.29,.06)):
        n=int(d*SR);o[n:]+=x[:-n,::-1]*g
    return o
m=rev(fx) if '--sfx' in sys.argv else rev(mus)+rev(fx);m=np.tanh(m/np.abs(m).max()*1.35)*.76
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((m*32767).astype('<i2').tobytes())
