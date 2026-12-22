# "Lampu Kecil" - gubahan asli piano + gitar akustik, 43s, ikut babak video.
# Perlu: fluidsynth, fluid-soundfont-gm, mido.  python3 muzik.py out.mid
import mido,random,sys
random.seed(7);ev=[]            # (masa, saluran, nota, kuat, panjang)
PN,GT,BS,ST,DR=0,1,2,3,9
def n(t,ch,p,v,d,h=.008):
    ev.append((max(0,t+random.uniform(-h,h)),ch,p,max(1,min(120,int(v+random.uniform(-4,4)))),d))
NOTE=dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11)
def N(s):return NOTE[s[0]]+(1 if '#' in s else 0)+12*(int(s[-1])+1)
# --- BAHAGIAN 1: sayu, piano sahaja (0 - 9.2s)
B1=2.3
for i,(b,ch,mel) in enumerate([('E2',['B3','E4','G4'],[(0,'B4'),(1.5,'A4'),(2.5,'G4')]),('C3',['G3','C4','E4'],[(0,'E4'),(2,'D5'),(3,'B4')]),
   ('A2',['E3','A3','C4'],[(0,'C5'),(1.5,'B4'),(2.5,'E4')]),('D3',['A3','D4','F#4'],[(0,'A4'),(2.5,'F#4')])]):
    t=i*B1+.05;b4=B1/4;n(t,PN,N(b),46,B1)
    for k,p in enumerate([ch[0],ch[1],ch[2],ch[1]]):n(t+(k+.5)*b4,PN,N(p),34,B1*.7)
    for q,p in mel:n(t+q*b4,PN,N(p),62-i*3,b4*2)
# --- mancis: nada berulang yang makin perlahan, berhenti tepat bila padam (9.3 - 13.3s)
for p in('E2','B2'):n(9.3,PN,N(p),50,3.9)
for k in range(8):n(9.3+k*.48,PN,N(('G4','B4')[k%2]),52-k*4,.6);n(9.3+k*.48+.24,PN,N('E4'),36-k*3,.4)
# --- lampu menyala: tiga nota harapan (15.5 - 17.6s)
for t,p in((15.5,'G4'),(16.15,'D5'),(16.8,'B5')):n(t,PN,N(p),50,1.6)
for k,p in enumerate(('D4','F#4','A4','D5')):n(17.2+k*.12,PN,N(p),44+k*5,.5)
# --- BAHAGIAN 2: cerah (17.7 - 41.1s), 10 bar
T0,BAR=17.7,2.34;b4=BAR/4
G=('G2',['G2','D3','G3','B3','D4','G4']);D=('F#2',['F#2','D3','A3','D4','F#4']);E=('E2',['E2','B2','G3','B3','D4','G4'])
C=('C3',['C3','E3','G3','D4','G4']);A=('A2',['A2','E3','G3','C4','E4']);D2=('D3',['D3','A3','D4','G4']);D3=('D3',['D3','A3','D4','F#4'])
prog=[G,C,E,D3, G, C,D,E,C,D3]
mel=[[(0,'D5',1),(1,'B4',.5),(1.5,'D5',1),(2.5,'G5',1.5)],[(0,'E5',1.5),(1.5,'D5',.5),(2,'C5',1),(3,'E5',1)],
 [(0,'D5',1),(1,'B4',1),(2.5,'A4',.5),(3,'B4',1)],[(0,'A4',2),(2.5,'D5',.5),(3,'F#5',1)],[(0,'G5',1.5),(1.5,'D5',.5),(2,'B4',1),(3,'D5',.5),(3.5,'E5',.5)],
 [(0,'G5',1),(1,'E5',.5),(1.5,'G5',1),(2.5,'A5',1.5)],[(0,'F#5',1.5),(1.5,'D5',.5),(2,'A5',1),(3,'F#5',1)],
 [(0,'G5',1),(1,'B5',1),(2,'A5',.5),(2.5,'G5',1.5)],[(0,'E5',1),(1,'G5',.5),(1.5,'E5',1),(2.5,'D5',1.5)],[(0,'D5',1),(1,'E5',.5),(1.5,'F#5',1),(2.5,'A5',1.5)]]
for i,(root,v) in enumerate(prog):
    t=T0+i*BAR;big=i>=5
    # gitar: petikan dulu, strum bila kawan-kawan datang
    if not big:
        for k,x in enumerate([0,2,3,4,2,3,4,3]):n(t+k*b4/2,GT,N(v[min(x,len(v)-1)]),66 if k%4==0 else 54,b4*1.6)
    else:
        for q,up,vel in((0,0,70),(1,0,60),(1.5,1,50),(2.5,1,54),(3,0,62),(3.5,1,48)):
            s=v[::-1][:4] if up else v
            for k,p in enumerate(s):n(t+q*b4+k*.011,GT,N(p),vel-k*2,b4*.9,.003)
    # piano: melodi + akord lembut
    for q,p,d in mel[i]:
        n(t+q*b4,PN,N(p),80 if big else 73,d*b4*1.05)
        if big and q in(0,2.5):n(t+q*b4,PN,N(p)-12,52,d*b4)
    for q in((0,2) if not big else(0,1.5,2.5)):
        for p in v[2:5]:n(t+q*b4,PN,N(p),42,b4*1.6)
    r=N(root);r=r if r<43 else r-12
    n(t,BS,r,68,b4*1.4)
    if i:n(t+1.5*b4,BS,r,54,b4*.45);n(t+2*b4,BS,r+(12 if big and i%2 else 0),62,b4*1.8)
    # tali lembut
    if i>=2:
        for p in v[2:5]:n(t,ST,N(p)+(12 if big else 0),44 if big else 32,BAR*1.03)
    # rentak: klik lembut dulu, tepukan bila ramai
    if i>=1:
        for k in range(8):n(t+k*b4/2,DR,70,34 if k%2 else 24,.1)
        n(t,DR,36,58 if big else 46,.2);n(t+2.5*b4,DR,36,48 if big else 34,.2)
        for q in(1,3):n(t+q*b4,DR,37,44,.2)
        if big:
            for q in(1,3):n(t+q*b4,DR,39,46,.2)
if True:                         # penutup: akord G bergema
    t=T0+10*BAR
    for k,p in enumerate(('G2','D3','G3','B3','D4','G4')):n(t+k*.018,GT,N(p),66,1.8,.002)
    for k,p in enumerate(('G3','B3','D4','G4','D5','G5')):n(t+k*.06,PN,N(p),62,1.8,.002)
    n(t,BS,31,62,1.7)
m=mido.MidiFile(ticks_per_beat=500);tr=mido.MidiTrack();m.tracks.append(tr)   # 1 tick = 1ms
tr.append(mido.MetaMessage('set_tempo',tempo=500000))
for ch,pr,vol,pan,rv in((PN,0,104,58,60),(GT,25,92,82,45),(BS,32,88,64,15),(ST,49,62,48,80),(DR,0,66,64,40)):
    tr.append(mido.Message('program_change',channel=ch,program=pr))
    for c,x in((7,vol),(10,pan),(91,rv)):tr.append(mido.Message('control_change',channel=ch,control=c,value=x))
msgs=[]
for t,ch,p,v,d in ev:msgs+=[(t,1,mido.Message('note_on',channel=ch,note=p,velocity=v)),(t+d,0,mido.Message('note_off',channel=ch,note=p))]
for t,x in((0,127),(13.32,0)):msgs.append((t,2,mido.Message('control_change',channel=PN,control=64,value=0)))
last=0
for t,_,x in sorted(msgs,key=lambda q:q[:2]):
    k=int(t*1000/1.0);x.time=k-last;last=k;tr.append(x)
m.save(sys.argv[1])
