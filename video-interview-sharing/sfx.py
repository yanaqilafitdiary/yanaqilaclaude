import numpy as np,wave,json
SR=48000;T=json.load(open("edl.json"))["total"]/30;o=np.zeros(int(T*SR)+SR);rng=np.random.default_rng(3)
def add(t,x,g):
    i=int(max(0,t)*SR);n=min(len(x),len(o)-i);o[i:i+n]+=x[:n]*g
def whoosh(d=.5,lo=400,hi=3500):
    n=int(d*SR);x=rng.normal(size=n);k=np.linspace(0,1,n);fc=lo+(hi-lo)*np.sin(k*np.pi);y=np.zeros(n);a=b=0.
    for i in range(n):
        f=2*np.sin(np.pi*fc[i]/SR);h=x[i]-a-.7*b;b+=f*h;a+=f*b;y[i]=b
    y*=np.sin(k*np.pi)**2;return y/abs(y).max()
def pop(f=520):
    t=np.arange(int(.11*SR))/SR;return np.sin(2*np.pi*(f*t+900*t*t))*np.exp(-t*38)*np.minimum(1,t*700)
def ting(f=1320):
    t=np.arange(int(.8*SR))/SR;return sum(np.sin(2*np.pi*f*m*t)*np.exp(-t*(6+3*m))/m for m in(1,2,3.01))/1.8
W=whoosh();G=whoosh(.75,900,6000)
for t in(2.8,67.43,122.37,150.2,171.47):add(t-.25,W,.2)
for t in(24.83,51.77,107.9,154.17):add(t-.38,G,.15);add(t,ting(2100),.035)
for t in(43.83,134.53,9.0,86.9):add(t,W,.15)
for i,t in enumerate([1.8,5.45,16,18.5,19.25,23.5,25.15,29.8,32.4,33,39.9,48.2,52.9,55,58.4,58.62,58.84,62.2,65,69.3,71.2,74.2,75.1,77.7,79.2,81.6,95,97.3,101.9,103.9,105.9,108.1,110,112,114.9,120.7,124.5,128,133.5,134.8,136,136.4,136.8,138.6,143.1,145.5,152.2,154.4,156.45,157.9,165.1,167.3,169.5,172.3,176.05,176.6,177.1]):add(t+.06,pop(440+60*(i%4)),.13)
for t in(12.4,36.1,57.4,162.05,177.8):add(t,ting(),.09)
for i in range(4):add(73.7+100+i*.175,pop(900),.05)
w=wave.open("sfx.wav","w");w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes())
