import wave,numpy as np,json
def L(p):
    w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
for n in "4633 4635 4647 4649 4652 4660 4661 4662 4663 4670 4674 4681".split():
    x=L(f"dn16/IMG_{n}.wav");h=160;N=(len(x)-512)//h
    F=np.stack([x[i*h:i*h+512]*np.hanning(512) for i in range(N)]);P=np.abs(np.fft.rfft(F))[:,4:110]
    r=20*np.log10(np.sqrt((F**2).mean(1))+1e-7); E=P.reshape(N,-1)
    B=np.log(np.stack([P[:,i:i+6].sum(1) for i in range(0,102,6)],1)+1e-3)
    d=np.array([np.abs(B[min(i+6,N-1)]-B[i]).mean() for i in range(N)])
    def runs(c,m):
        o=[];s=None
        for i,v in enumerate(list(c)+[False]):
            if v and s is None:s=i
            if not v and s is not None:
                if (i-s)*.01>=m:o.append((round(s*.01,2),round(i*.01,2)))
                s=None
        return o
    W=[w for s in json.load(open(f"tr_{n}.json")) for w in s["w"]]
    st=runs((r>-38)&(np.convolve(d,np.ones(9)/9,'same')<.42),.3)
    print("##",n,"\n sil",runs(r<-41,.2),"\n steady",[(a,b,"/".join(w[2].strip() for w in W if w[0]<b and w[1]>a)) for a,b in st])
