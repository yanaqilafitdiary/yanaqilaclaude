const cv=document.getElementById('c');let g=cv.getContext('2d');const W=1080,H=1920,TAU=Math.PI*2;
const P={pink:'#f9b9cf',hot:'#ec6f9c',blush:'#fde6ee',blue:'#b9dcf3',deep:'#5a9cc9',sky:'#e4f2fb',ink:'#46343d',butter:'#fff0b8'};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mixn=(a,b,k)=>a+(b-a)*k,sg=(t,a,b)=>cl((t-a)/(b-a)),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out=x=>1-Math.pow(1-x,3),inn=x=>x*x*x;
const back=(x,c=1.9)=>x<=0?0:x>=1?1:1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);
const RN=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)},hs=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))%9973,7);
const spring=(t,t0,f=3.2,d=5)=>t<t0?0:1-Math.exp(-d*(t-t0))*Math.cos(TAU*f*(t-t0)*.5);
const D=d=>d*Math.PI/180;let T=0;const I={};
function S(f){g.save();f();g.restore()}
// getaran stop-motion, 8 gambar sesaat
const boil=(id,a=1)=>{const k=Math.floor(T*8)+hs(id);return[(RN(k)-.5)*3*a,(RN(k+50)-.5)*3*a,(RN(k+99)-.5)*.022*a]};
function spr(n,x,y,o={}){const i=I[n];if(!i)throw Error('tiada '+n);const b=o.still?[0,0,0]:boil(n+(o.id||''),o.b??1),s=o.s??1;if(s<=0||(o.a??1)<=0)return;S(()=>{g.translate(x+b[0],y+b[1]);g.rotate((o.r||0)+b[2]);g.scale(s*(o.sx??1),s*(o.sy??1));g.globalAlpha*=o.a??1;g.drawImage(i,-i.width/2,-i.height/2)})}
// kertas dihentak ke atas skrin
function slam(n,x,y,t0,o={}){const k=(T-t0+.07)/(o.d||.24);if(k<=0)return;const e=k>=1?1:back(k,2.4),dir=RN(hs(n+(o.id||'')))-.5;spr(n,x,y,{...o,s:(o.s??1)*mixn(o.from??1.75,1,e),r:(o.r||0)+(1-e)*dir*.9,a:(o.a??1)*cl(k*3.5)})}
function pop(n,x,y,t0,o={}){const k=(T-t0+.05)/.32;if(k<=0)return;spr(n,x,y,{...o,s:(o.s??1)*back(cl(k),2.6),r:(o.r||0)+(1-back(cl(k)))*-.6})}
// baris keratan kata
function row(y,items,o={}){const z=o.s||1,w=items.map(([n])=>(I[n].width-92)*z),gap=o.gap??8,tot=w.reduce((a,b)=>a+b,0)+gap*(w.length-1);let x=o.x!=null?o.x:(W-tot)/2;items.forEach(([n,t0,dy],i)=>{slam(n,x+w[i]/2,y+(dy||0)+(RN(hs(n))-.5)*10,t0,{s:z,...o.o});x+=w[i]+gap})}
function face(n,x,y,s=1,r=0,o={}){const b=o.still?[0,0,0]:boil('f'+(o.id||n),1),k=KJ[n];if(s<=0)return;S(()=>{g.translate(x+b[0],y+b[1]);g.rotate(r+b[2]);g.scale(s*(o.sx??1),s*(o.sy??1));g.shadowColor='rgba(70,52,61,.33)';g.shadowBlur=20;g.shadowOffsetY=12;g.drawImage(I['k'+n],k.x,k.y-8,k.w,k.h)})}
// tukar ekspresi dengan lantun kecil. seq=[[masa,foto],...]
function faceSeq(seq,x,y,s,r,o){let c=seq[0];for(const q of seq)if(T>=q[0])c=q;const k=T-c[0],q=c===seq[0]?0:Math.exp(-k*9)*Math.sin(k*26);face(c[1],x,y,s*(1+q*.14),r+q*.08,{sx:1+q*.06,sy:1-q*.06,id:'x',...o})}
let pat;const PB={T:new Path2D('M-84 6Q0 34 84 6L146 405Q0 442-146 405Z'),L:new Path2D('M-46-20H46L58 230H-58Z'),K:new Path2D('M-34 228H34L74 280H-36Z'),K2:new Path2D('M34 228H-34L-74 280H36Z')};
const oc=document.createElement('canvas');oc.width=W;oc.height=H;
// anak patung kertas: badan kertas + muka sebenar
function doll(x,y,s,o){const G=g;g=oc.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);const b=boil('doll',1);
 const base=()=>{g.translate(x+b[0],y+b[1]);g.rotate(D(o.r||0)+b[2]*.6);g.scale(s*(o.sx??1),s*(o.sy??1))};
 const body=line=>{const fi=(p,c)=>{if(line){g.strokeStyle=g.fillStyle='#fff';g.lineWidth=26;g.lineJoin='round';g.stroke(p)}else g.fillStyle=c;g.fill(p)},rr=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p},ci=(x,y,r)=>{const p=new Path2D();p.arc(x,y,r,0,TAU);return p};
  for(const[q,a]of[[-1,o.ll??4],[1,o.rl??-4]])S(()=>{g.translate(q*48,300);g.rotate(D(a));fi(PB.L,P.deep);const k=q>0?PB.K:PB.K2;fi(k,'#fff');if(!line){g.strokeStyle=P.hot;g.lineWidth=7;g.stroke(k)}});
  for(const[q,a,c]of[[-1,o.la??20,o.la2??0],[1,o.ra??-20,o.ra2??0]])S(()=>{g.translate(q*74,48);g.rotate(D(a));fi(rr(-30,-24,60,150,28),pat);g.translate(0,112);g.rotate(D(c));fi(ci(0,138,27),'#d9a988');fi(rr(-28,-20,56,140,22),pat)});
  fi(PB.T,pat);if(!line)for(const q of[-74,74]){g.fillStyle='#e8b84f';g.fill(ci(q,48,10));g.strokeStyle='#b98a2b';g.lineWidth=3;g.stroke(ci(q,48,10))}};
 S(()=>{base();body(1);body(0)});g=G;S(()=>{g.shadowColor='rgba(70,52,61,.33)';g.shadowBlur=20;g.shadowOffsetY=12;g.drawImage(oc,0,0)});
 S(()=>{base();const h=o.hs||1.12;faceSeq(o.f,0,0,h,D(o.tilt||0))})}
const bg=(n,z=1)=>{const i=I[n],k=1+.03*Math.sin(T*.5);g.drawImage(i,-70-(k-1)*600+Math.sin(T*.7)*14,-90+Math.cos(T*.6)*14-(k-1)*900,1220*k,2100*k)};
const cam=(z,x=540,y=960,r=0)=>{g.translate(x,y);g.rotate(r);g.scale(z,z);g.translate(-x,-y)};
const shake=(t0,a=16)=>{const k=T-t0;if(k>0&&k<.35){const q=(1-k/.35)*a;g.translate(Math.sin(k*95)*q,Math.cos(k*80)*q*.7)}};
const punch=t0=>{const k=T-t0;return k<0?0:Math.exp(-k*7)*cl(k*20)};
function strike(x1,y1,x2,y2,t0,w=20){const k=io(sg(T,t0,t0+.2));if(k<=0)return;g.strokeStyle='#fff';g.lineCap='round';for(const[c,l]of[['#fff',w+10],[P.hot,w]]){g.strokeStyle=c;g.lineWidth=l;g.beginPath();g.moveTo(x1,y1);g.quadraticCurveTo((x1+x2)/2,y1-14,mixn(x1,x2,k),mixn(y1,y2,k));g.stroke()}}
function bigX(x,y,s,t0,t1=99){const k=sg(T,t0,t0+.12),j=sg(T,t0+.1,t0+.22),e=1-sg(T,t1,t1+.12);if(k<=0||e<=0)return;S(()=>{g.globalAlpha=e;g.lineCap='round';for(const[c,w]of[['#fff',70],[P.hot,48]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x-s,y-s);g.lineTo(x-s+2*s*k,y-s+2*s*k);if(j>0){g.moveTo(x+s,y-s);g.lineTo(x+s-2*s*j,y-s+2*s*j)}g.stroke()}})}
// serpihan kertas
function conf(x,y,t0,n=26,pw=1,seed=0){const k=T-t0;if(k<=0||k>1.5)return;const C=[P.hot,P.deep,P.butter,P.pink,P.blue,'#fff'];for(let i=0;i<n;i++){const a=RN(i+seed)*TAU,v=(420+RN(i+seed+40)*900)*pw,f=1-Math.exp(-k*3.2);S(()=>{g.translate(x+Math.cos(a)*v*f*.6,y+Math.sin(a)*v*f*.6+k*k*420);g.rotate(k*(RN(i)*14-7)+i);g.globalAlpha=1-sg(k,.9,1.5);g.fillStyle=C[i%6];g.fillRect(-15,-9,30,18*Math.abs(Math.cos(k*9+i))+4)})}}
const hop=(k,h)=>-4*h*k*(1-k);

/* ---------- 8 BABAK ---------- */
function s1(){bg('b1');shake(2.28,26);const p=punch(2.28);cam(1+.05*sg(T,0,3.6)+p*.1,540,1000);
 const b=mixn(.72,1,back(sg(T,-.05,.3)));S(()=>{g.translate(540,985);g.rotate(T*.14);spr('burst',0,0,{s:b*1.05+p*.25})});
 const hy=1200-Math.abs(Math.sin(T*5.2))*16*(T<2.2?1:.2);faceSeq([[-1,1],[.72,4],[2.26,1]],540,hy,1.42*mixn(.72,1,back(sg(T,-.08,.3),2.6))+p*.2,Math.sin(T*2.6)*.05-.03);
 row(285,[['azam',.12],['diet',.42],['aku',.66]]);row(468,[['d1',.90],['d2',1.1],['d3',1.32],['d4',1.52]],{gap:14});
 pop('star',125,690,.5,{r:Math.sin(T*3)*.2});pop('heart',945,690,.8,{r:.2+Math.sin(T*3+1)*.2,s:1+.08*Math.sin(T*9)});pop('flower',110,1090,1.1,{r:T*.6});pop('starp',985,1060,1.3,{r:-T*.5,s:.9});
 slam('bukan',300,1255,2.28,{r:-.12,from:2.6,s:1.0});
 // "nak kurus" digunting
 const c=2.98,q=sg(T,c,c+.7),dn=q*q*560,k=back(sg(T,2.55,2.8));if(k>0){S(()=>{g.translate(mixn(1400,560,k),1340);spr('kurusL',0-q*50,dn,{r:.03-q*.7});spr('kurusR',295+q*60,dn*1.1,{r:.03+q*.9})});
  const sc=sg(T,2.72,2.96),o=T<c?.42*(1-inn(sg(T,2.86,c))):.42*sg(T,c+.05,c+.2),sy=mixn(1750,1375,back(sc))-(T>c?q*0:0)+sg(T,c+.12,c+.45)*600;if(sc>0)S(()=>{g.translate(695,sy);spr('sc1',0,0,{r:o,b:0});spr('sc2',0,0,{r:-o,b:0})})}
 conf(695,1330,2.98,22,.7,9)}
function s2(){bg('b2');shake(5.86,18);cam(1+.04*sg(T,3.6,6.9)+punch(5.86)*.05,540,900);
 row(290,[0,1,2,3,4].map(i=>['ha'+i,4.88+i*.075]),{gap:12});row(470,[['bukan2',5.50],['plan',5.86]]);
 const sw=T<4.15?0:(1-Math.exp(-3*(T-4.15))*Math.cos((T-4.15)*9)),cx=mixn(1500,770,cl(sw,0,1.2));S(()=>{g.translate(cx,640);g.rotate(.09+Math.sin(T*2.2)*.025+(1-sw)*.4);spr('clip',0,300,{b:.6,still:1})});
 slam('kosong',780,1000,6.12,{r:-.16,s:1.05});
 const d=spring(T,3.68,2.4,5),y=mixn(-500,1015,d),sq=Math.exp(-Math.max(0,T-3.95)*6)*Math.sin(Math.max(0,T-3.95)*20)*.1;
 doll(325,y,.86,{f:[[0,2]],tilt:-6+Math.sin(T*2.4)*5,la:15,la2:-116,ra:-22+Math.sin(T*2.4)*8,ra2:-10,ll:4+Math.sin(T*2.4)*2,sx:1+sq,sy:1-sq});
 for(const[x,yy,t0,s]of[[545,690,4.5,.62],[130,600,5.0,.5],[560,1330,6.2,.55]])pop('q',x,yy+Math.sin(T*3+x)*14,t0,{s,r:Math.sin(T*3+x)*.2});pop('flowerp',960,1370,4.8,{r:T*.5});pop('tapep',770,640,4.7,{r:-.06})}
function s3(){bg('b3');const ring=(T>7.05&&T<8.1)||(T>8.46&&T<8.9);shake(8.46,24);const p=punch(8.46);cam(1+.03*sg(T,6.8,10)+p*.08,540,960);
 row(285,[['esok',7.12],['pagi',7.44]]);row(460,[['nak3',8.18],['buat',8.30],['apa',8.46]]);
 const y=mixn(-500,985,spring(T,6.85,2.4,6)),r=ring?Math.sin(T*70)*.07:Math.sin(T*2)*.02;S(()=>{g.translate(540,y);g.rotate(r);spr('clock',0,0,{s:.92,still:1});g.lineCap='round';g.strokeStyle=P.ink;for(const[a,l,w]of[[T*2.4,120,20],[T*9,165,13]]){g.lineWidth=w;g.beginPath();g.moveTo(0,-9);g.lineTo(Math.sin(a)*l,-9-Math.cos(a)*l);g.stroke()}g.fillStyle=P.hot;g.beginPath();g.arc(0,-9,17,0,TAU);g.fill()});
 if(ring){g.strokeStyle=P.hot;g.lineWidth=12;g.lineCap='round';for(const q of[-1,1])for(let i=0;i<3;i++){const a=-.95+i*.28,l=40+20*Math.sin(T*40+i);g.beginPath();g.moveTo(540+q*Math.cos(a)*355,900+Math.sin(a)*355);g.lineTo(540+q*Math.cos(a)*(355+l),900+Math.sin(a)*(355+l));g.stroke()}}
 // tiga muka mengelilingi jam
 const sp=T<8.46?(T-7)*1.55:2.263+(T-8.46)*.5;[0,1,2].map(i=>{const a=sp+i*TAU/3+Math.PI/2;return{i,a,z:Math.sin(a)}}).sort((a,b)=>a.z-b.z).forEach(({i,a,z})=>{const k=back(sg(T,7.0+i*.16,7.35+i*.16)),s=(.66+z*.12)*k*(1+p*.4);
  const seq=[];for(let j=0;j<6;j++)seq.push([6.9+j*.36+i*.05,[2,3,2][(i+j)%3]]);seq.push([8.44,1],[9.2,[2,3,2][i]]);faceSeq(seq,540+Math.cos(a)*375,1160+z*170,s,Math.sin(T*3+i*2)*.12,{id:'o'+i})})}
function s4(){bg('b4');shake(12.48,16);cam(1+punch(13.76)*.05+.03*sg(T,10.4,15.7),600,1000);
 slam('num1',165,275,10.70,{r:-.12,from:2.6});row(255,[['stop',11.78],['nasi',12.24]],{x:310});strike(300,270,800,250,12.5);
 row(405,[['suku',13.20]],{x:310});row(560,[0,1,2,3,4,5,6].map(i=>['se'+i,13.74+i*.05]),{x:300,gap:6,s:.84});
 const px=705,py=1085,fl=sg(T,12.78,13.1),wob=Math.sin(T*2)*.03;
 if(fl<.5){const k=back(sg(T,11.45,11.75));spr('bowl',px,py+Math.sin(T*6)*8,{s:1.08*k,sx:Math.cos(fl*Math.PI),r:wob});bigX(px,py,170,12.48,12.78)}
 else{const e=Math.abs(Math.cos(fl*Math.PI));S(()=>{g.translate(px,py);g.scale(e,1);g.rotate(wob);spr('plate',0,0,{still:1});for(const[n,t0]of[['rice',13.20],['prot',13.44],['veg',13.74]])slam(n,0,0,t0,{from:1.7,still:1})});conf(px,py,13.8,26,1,3)}
 slam('lunch',780,1445,14.58,{r:-.05,s:1});
 const pt=sg(T,12.85,13.1);doll(245,1020+hop((T*1.6)%1,T>13.7&&T<15?26:0),.8,{f:[[0,7],[11.4,2],[12.84,4],[14.6,6]],tilt:Math.sin(T*2.6)*5,la:28+Math.sin(T*3)*8,ra:mixn(-25,-82,back(pt))+Math.sin(T*5)*4*pt,ra2:-12*pt});
 pop('heart',70,640,13.9,{s:.85*(1+.1*Math.sin(T*9))});pop('star',985,700,14.0,{r:T});pop('tapep',px,py-335,13.3,{r:-.08})}
const DAYS=['I','S','R','K','J','S','A'],KEEP=[1,3,5],dx=i=>540+(i-3)*127;
function s5(){bg('b5');shake(17.44,12);cam(1+.03*sg(T,15.7,20.3)+punch(18.72)*.05,540,960);
 slam('num2',925,275,16.10,{r:.12,from:2.6});row(240,[['hari',17.42]],{x:70,s:.9});strike(60,256,590,236,17.98);
 row(392,[['t3',18.70]],{x:70,s:.86});row(398,[0,1,2,3].map(i=>['ka'+i,18.90+i*.05]),{x:235,gap:8,s:.86});row(538,[['minggu',19.14]],{x:75,s:.9});
 const cy=mixn(2200,1290,spring(T,15.72,2,6));spr('cal',540,cy,{r:-.012,b:.6});pop('tapeb',160,cy-160,16.15,{r:-.12});pop('tapeb',915,cy-165,16.25,{r:.1});
 DAYS.forEach((d,i)=>{const keep=KEEP.includes(i),t1=17.12+i*.1,fall=keep?0:sg(T,18.2+i*.05,18.95+i*.05),x=dx(i),lit=T>t1&&(keep||fall<=0),land=keep?punch([18.78,19.12,19.46][KEEP.indexOf(i)]):0;S(()=>{g.translate(x,cy+land*14);g.scale(1+land*.12,1-land*.1);g.fillStyle=lit?P.pink:'#e9f3fa';g.beginPath();g.roundRect(-56,-118,112,236,18);g.fill();g.fillStyle=P.ink;g.font='50px Bowlby';g.textAlign='center';g.fillText(d,0,-52)});
  if(T>t1)pop('heart',x+fall*(RN(i)*200-100),cy+42+land*14+fall*fall*800,t1,{s:.72*(1+(keep&&T>18.7?.12*Math.sin(T*10+i):0)),r:fall*(RN(i+3)*6-3),id:'d'+i})});
 // lompat atas tiga hari
 const ST=[[18.42,540,dx(1)],[18.78,dx(1),dx(3)],[19.12,dx(3),dx(5)],[19.46,dx(5),540]];let x=540,y=0,air=0;const tired=T>16.9&&T<18.2;
 for(const[a,p,q]of ST)if(T>=a){const k=cl((T-a)/.33);x=mixn(p,q,k);y=hop(k,105);air=k<1?Math.sin(k*Math.PI):0}if(T>19.85){const k=((T-19.85)/.42)%1;y=hop(k,70);air=Math.sin(k*Math.PI)}
 const sq=T>18.42?(1-air)*.06:tired?.03:0;const d=back(sg(T,15.78,16.1)),run=tired?Math.sin(T*22):0;
 if(d>0)doll(x,mixn(1500,945,d)+y+(tired?run*6:0),.55,{f:[[0,4],[17.7,3],[18.36,5]],tilt:tired?12*sg(T,17.5,17.9):Math.sin(T*6)*6,la:mixn(22+run*40,142,air),ra:mixn(-22+run*40,-142,air),la2:18*air-(tired?60:0),ra2:-18*air+(tired?-60:0),ll:4+run*24+air*34,rl:-4+run*24-air*34,sx:1+sq,sy:1-sq});
 pop('star',105,760,18.9,{r:-T});pop('flower',960,640,19.1,{r:T*.7});conf(540,900,19.5,30,1.1,21)}
function s6(){bg('b6');cam(1+.03*sg(T,20.3,25.6)+punch(24)*.05,540,960);shake(23.2,14);
 slam('num3',165,275,20.70,{r:-.1,from:2.6});row(245,[['order',23.62]],{x:315,s:.92});row(383,[['kurang',23.84]],{x:315,s:.92});row(523,[0,1,2,3,4].map(i=>['ma'+i,24.0+i*.05]),{x:310,gap:8,s:.9});
 const bu=inn(sg(T,23.12,23.4));if(bu<1)S(()=>{g.translate(0,-600*bu);row(255,[['buang',21.90]],{x:315});row(405,[['airm',22.08]],{x:315});strike(300,425,810,398,22.62)});
 const inx=back(sg(T,21.1,21.45),1.2),away=io(sg(T,21.95,22.75)),bk=back(sg(T,23.08,23.38),1.5),cx=T<23.08?mixn(1500,745,inx)+away*250:mixn(995,745,bk),lean=T<23.08?away*.22:.22*(1-bk);
 S(()=>{g.translate(cx,1490);g.rotate(lean+Math.sin(T*2.4)*.015);g.translate(0,-450);spr('cup',0,0,{s:.98,still:1});const v=mixn(1,.25,io(sg(T,23.84,24.4)));g.fillStyle=v>.6?'#e2486f':P.hot;g.beginPath();g.roundRect(-127,88,254*v,45,22);g.fill();g.fillStyle='#fff';g.font='30px Bowlby';g.textAlign='left';if(v>.3)g.fillText(Math.round(v*100)+'%',-112,122);if(T>24.35){g.fillStyle=P.ink;g.fillText('25%',-46,122)}
  for(let i=0;i<7;i++){const q=sg(T,23.84+i*.06,24.5+i*.06);if(q>0&&q<1){g.save();g.translate(-60+i*20+Math.sin(i*4)*160*q,80-hop(q,-0)-q*380+q*q*300);g.rotate(q*6+i);g.globalAlpha=1-q;g.fillStyle='#fff';g.strokeStyle=P.deep;g.lineWidth=5;g.fillRect(-20,-20,40,40);g.strokeRect(-20,-20,40,40);g.restore()}}});
 const push=away*(T<23.08?1:1-bk);doll(245+push*120,1020,.8,{f:[[0,1],[21.7,2],[23.12,4],[24.12,6]],r:push*10,tilt:Math.sin(T*2.6)*5,la:mixn(28,-70,push),la2:mixn(0,-20,push),ra:mixn(-105,-84,push)+(push<.1?Math.sin(T*4)*6:0),ra2:-14,ll:4+push*18,rl:-4+push*10});
 pop('star',395,770,24.2,{s:.8*(1+.25*Math.sin(T*14)*Math.exp(-(T-24.2)*2)),r:T});pop('heart',985,690,24.4,{s:.9+.08*Math.sin(T*9)});pop('bow',90,540,24.3,{r:-.15})}
function s7(){bg('b7');shake(27.0,20);cam(1+.03*sg(T,25.6,28)+punch(27.0)*.07,540,960);
 row(290,[['azam7',26.02],['kecil',26.28]]);row(465,[['tapi',26.72],...[0,1,2,3,4,5].map(i=>['ja'+i,27.0+i*.045])],{s:.84,gap:6});
 const N=[[195,1375,-.09],[540,1300,.05],[885,1225,-.05]],HT=[25.85,26.35,26.95];N.forEach(([x,y,r],i)=>{const l=punch(HT[i]+.3);slam('n'+(i+1),x,y+l*16,25.62+i*.14,{r,s:1.03});for(const[a,b]of[[-120,-110],[125,-95]])pop(i%2?'flower':'flowerp',x+a,y+b,HT[i]+.32,{s:.62,r:T*.8+a,id:'z'+i+a})});
 let x=-250,y=950,air=0;const pts=[[-250,960],[195,950],[540,875],[850,800]];HT.forEach((h,i)=>{if(T>=h-.02){const k=cl((T-h)/.32);x=mixn(pts[i][0],pts[i+1][0],k);y=mixn(pts[i][1],pts[i+1][1],k)+hop(k,100);air=k<1?Math.sin(k*Math.PI):0}});if(T>27.35){const k=((T-27.35)/.36)%1;y+=hop(k,45);air=.7*Math.sin(k*Math.PI)}
 // titik kaki patung: badan 300+280 unit
 doll(x,y+40,.52,{f:[[0,4],[26.3,5]],r:air*4,tilt:Math.sin(T*7)*6,la:mixn(24,120,air),ra:mixn(-24,-120,air),la2:-20*air,ra2:-20*air,ll:4+air*30,rl:-4-air*30,sx:1+(1-air)*.04,sy:1-(1-air)*.04});
 pop('heart',110,690,26.4,{r:-.2,s:1+.1*Math.sin(T*9)});pop('star',420,680,27.1,{r:T});conf(850,900,27.3,34,1.2,55)}
function s8(){bg('b8');const e=T>30.93;shake(31.78,14);cam(1+.03*sg(T,28,35)+punch(31.78)*.05,540,960);
 const ex=inn(sg(T,30.72,30.95));if(ex<1)S(()=>{g.translate(0,-700*ex);row(290,[['satu',28.44],['azam7',28.72]]);row(470,[['kecil',28.98],['korang',29.24]])});
 if(e){row(270,[['lets',30.96],['stay',31.22],['fit',31.48]]);row(445,[...'123456789'].map((c,i)=>['to'+i,31.76+i*.05]),{gap:4,s:.93})}
 [[165,900,1,-.17],[915,900,6,.17],[150,1215,2,.14],[930,1215,4,-.14]].forEach(([x,y,n,r],i)=>{const t0=28.12+i*.17,k=(T-t0)/.22;if(k>0)face(e&&T>31.9?[5,4,5,6][i]:n,x,y+hop(((T*1.4+i*.25)%1),e?22:8),.56*mixn(1.8,1,back(cl(k))),r+Math.sin(T*2.5+i)*.07,{id:'c'+i})});
 const d=back(sg(T,28.0,28.3)),u=e?1:0;doll(540,mixn(2100,1010,d)+hop((T*1.7)%1,e?30:6),.84,{f:[[0,4],[29.8,7],[31.0,5],[33.2,4]],tilt:Math.sin(T*2.6)*5,la:mixn(24,140,u*back(sg(T,31,31.3)))+Math.sin(T*8)*10*u,ra:mixn(T>29.8?-8:-24,-140,u*back(sg(T,31,31.3)))+Math.sin(T*8)*10*u,la2:12*u,ra2:-12*u});
 // kotak komen
 const c=back(sg(T,29.78,30.02)),q=inn(sg(T,32.35,32.6));if(c>0&&q<1){S(()=>{g.translate(540,mixn(1750,1325,c)+q*700);spr('komen',0,0,{r:-.012,s:1.0,b:.5});g.font='700 56px Gaegu';g.textAlign='left';g.fillStyle=P.ink;const s='jalan 10 minit lepas Isyak',n=Math.floor(sg(T,30.02,31.3)*s.length);if(!n){g.globalAlpha=.45;g.fillText('tulis azam kecil korang...',-395,18)}else{g.fillText(s.slice(0,n),-395,18);const w=g.measureText(s.slice(0,n)).width;if(n<s.length||Math.sin(T*9)>0)g.fillRect(-388+w,-28,5,56)}});pop('heart',905,1325+q*700,31.35,{s:.7})}
 slam('fls',540,1300,32.62,{r:-.02,s:1.05});slam('wash',540,1425,32.95,{r:.015});conf(540,800,31.85,46,1.5,77);conf(540,900,32.7,34,1.4,140);
 pop('starp',85,640,31.9,{r:T});pop('heart',985,640,32.0,{s:1+.1*Math.sin(T*9)});pop('flower',80,1500,33,{r:T*.6});pop('star',1000,1480,33.1,{r:-T*.6})}

const wo=document.createElement('canvas').getContext('2d');
function caption(){const l=L.find(l=>T>=l[0][1]-.05&&T<l[l.length-1][1]);if(!l||T>32.55)return;const ws=l.slice(0,-1).map(([w,t0],i)=>({k:w[0]=='*',s:w.replace('*',''),t0,t1:l[i+1][1]})),z=58;g.font=z+'px Elite';ws.forEach(w=>w.w=g.measureText(w.s).width+(w.k?30:0));const sp=22,tot=ws.reduce((a,w)=>a+w.w+sp,-sp),e=back(sg(T,l[0][1]-.05,l[0][1]+.14));
 S(()=>{g.translate(540,1560);g.rotate(-.012);const f=Math.min(1,900/tot);g.scale(f*(.85+.15*e),f*(.85+.15*e));g.globalAlpha=cl(e);g.shadowColor='rgba(70,52,61,.3)';g.shadowBlur=22;g.shadowOffsetY=10;g.fillStyle='#fff';g.beginPath();g.roundRect(-tot/2-40,-58,tot+80,112,20);g.fill();g.shadowColor='transparent';g.textAlign='center';let x=-tot/2;for(const w of ws){const on=T>=w.t0-.04,k=sg(T,w.t0-.04,w.t0+.14),j=Math.sin(k*Math.PI)*9;if(w.k&&on){S(()=>{g.translate(x+w.w/2,-j*.5);const q=back(k,3);g.scale(q,q);g.fillStyle=P.hot;g.beginPath();g.roundRect(-w.w/2,-37,w.w,72,14);g.fill()})}g.fillStyle=on?(w.k?'#fff':P.ink):'#cdbfc6';g.fillText(w.s,x+w.w/2,19-j);x+=w.w+sp}})}
// peralihan: kertas koyak menyapu skrin
const SC=[[0,s1],[3.68,s2],[6.82,s3],[10.38,s4],[15.62,s5],[20.28,s6],[25.5,s7],[27.96,s8]];
const tc=document.createElement('canvas');tc.width=W;tc.height=H;const TR=.34;
function edge(k,d,off){const p=new Path2D(),n=30,L0=(d%2?H:W)+260,m=mixn(-160,L0,k)+off;const q=[];for(let i=0;i<=n;i++)q.push([m+(RN(i+d*40+(off?500:0))-.5)*70+(i/n-.5)*160,(i/n)*(d%2?W:H)]);const M=(a,b)=>d==0?[a,b]:d==1?[b,H-a]:d==2?[W-a,b]:[b,a];q.forEach(([a,b],i)=>i?p.lineTo(...M(a,b)):p.moveTo(...M(a,b)));p.lineTo(...M(-600,(d%2?W:H)));p.lineTo(...M(-600,0));p.closePath();return p}
function draw(t){T=t;g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;let i=SC.length-1;while(t<SC[i][0])i--;const k=(t-SC[i][0])/TR;
 if(i&&k<1){S(SC[i-1][1]);g=tc.getContext('2d');g.setTransform(1,0,0,1,0,0);S(SC[i][1]);g=cv.getContext('2d');const d=(i*3+2)%4,e=io(cl(k));S(()=>{g.shadowColor='rgba(70,52,61,.5)';g.shadowBlur=36;g.fillStyle='#fff';g.fill(edge(e,d,46))});S(()=>{g.clip(edge(e,d,0));g.drawImage(tc,0,0)})}else S(SC[i][1]);
 S(()=>spr('brand',540,130,{still:1}));caption()}
window.ready=(async()=>{const st=document.createElement('style');st.textContent=FONTS;document.head.append(st);await Promise.all(['Elite','Bowlby','Gaegu'].map(f=>document.fonts.load((f=='Gaegu'?'700 ':'')+'40px '+f)));
 await Promise.all(Object.entries(SP).map(async([k,u])=>{const i=new Image();i.src=u;await i.decode();I[k]=await createImageBitmap(i)}));
 const c=document.createElement('canvas');c.width=c.height=40;const q=c.getContext('2d');q.fillStyle='#fde6ee';q.fillRect(0,0,40,40);q.fillStyle='#f9b9cf88';q.fillRect(0,0,20,40);q.fillRect(0,0,40,20);pat=q.createPattern(c,'repeat')})();
window.frame=t=>{draw(t);return cv.toDataURL('image/jpeg',.93).slice(23)};
if(!location.hash)ready.then(()=>{const s=performance.now();(function l(){draw(((performance.now()-s)/1000)%DUR);requestAnimationFrame(l)})()});
