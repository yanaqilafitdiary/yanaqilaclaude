import json,wave,numpy as np,subprocess,os,re
def L(p):
    w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
# Bahagian disimpan ikut susunan klip: ("nombor klip",[(mula,tamat),...])
KEEP=[("0001",[(0.5,10.0)])]
FPS=30
segs=[];t=0;clips=[]
for n,ks in KEEP:
    x=L(f"dn16/IMG_{n}.wav");r=20*np.log10(np.sqrt(np.convolve(x**2,np.ones(320)/320,'same'))[::160]+1e-7)
    c0=t
    for ki,(a,b) in enumerate(ks):
        i0,i1=int(a*100),int(b*100);q=r[i0:i1]<-41;cuts=[];s=None
        for i,v in enumerate(list(q)+[False]):
            if v and s is None:s=i
            if not v and s is not None:
                if i-s>=20 and s>3 and i<len(q)-3:cuts.append((a+s*.01+.065,a+i*.01-.055))
                s=None
        p=a;parts=[]
        for u,v in cuts:parts.append((p,u));p=v
        parts.append((p,b))
        for j,(u,v) in enumerate(parts):
            f0=round(u*FPS);f1=round(v*FPS)
            if f1-f0<2:continue
            segs.append(dict(c=n,f0=f0,n=f1-f0,o=t,head=(j==0)));t+=f1-f0
    clips.append(dict(c=n,o=c0,n=t-c0))
json.dump(dict(segs=segs,clips=clips,total=t),open("edl.json","w"))
print("total",t/FPS,"segs",len(segs));[print(c["c"],round(c["o"]/30,2),round(c["n"]/30,2)) for c in clips]
# words
ws=[]
for n,_ in KEEP:
    W=[w for s in json.load(open(f"tr_{n}.json")) for w in s["w"]]
    for w in W:
        a,b,tx=w[0],w[1],w[2].strip()
        m=min(b,a+.5);hit=None
        for s in segs:
            if s["c"]!=n:continue
            u,v=s["f0"]/FPS,(s["f0"]+s["n"])/FPS
            if v>a+.04 and u<b-.02: hit=(s["o"]/FPS+max(0,a-u),s["o"]/FPS+min(v,b)-u);break
        if hit: ws.append([n,round(a,2),round(hit[0],3),round(hit[1],3),tx])
json.dump(ws,open("words_raw.json","w"),ensure_ascii=False)
# audio
SR=48000;out=np.zeros(int(t/FPS*SR)+SR);fade=int(.012*SR)
cache={n:L(f"dn/IMG_{n}.wav") for n,_ in KEEP}
orig={n:L(f"au48/IMG_{n}.wav") for n,_ in KEEP}
for n in cache:
    a,b=cache[n],orig[n];m=min(len(a),len(b));y=.94*a[:m]+.06*b[:m]
    k=np.abs(y)>.01;cache[n]=y*(10**(-19/20)/np.sqrt((y[k]**2).mean()))
for s in segs:
    a=int(s["f0"]/FPS*SR)-fade//2;N=int(s["n"]/FPS*SR)+fade;y=cache[s["c"]][max(a,0):a+N].copy()
    y[:fade]*=np.linspace(0,1,fade);y[-fade:]*=np.linspace(1,0,fade);o=max(0,int(s["o"]/FPS*SR)-fade//2);out[o:o+len(y)]+=y
w=wave.open("voice_raw.wav","w");w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(out,-1,1)*32767).astype(np.int16).tobytes());w.close()
