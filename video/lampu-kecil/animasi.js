const cv=document.getElementById('c'); let g=cv.getContext('2d');
const W=1080,H=1920,TAU=Math.PI*2;
let DAY=0;const PINK='#E0567F',BLUE='#3E8FC9',INK='#4A2B3F',PP='#FBD3E0',BB='#CFE6F7',CREAM='#FFF7FA';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), L=(a,b,k)=>a+(b-a)*k;
const sg=(t,a,b)=>cl((t-a)/(b-a)), io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2, out=x=>1-Math.pow(1-x,3);
const back=x=>{const c=1.9;return x<=0?0:x>=1?1:1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const win=(t,a,b,i=.45,o=.4)=>Math.min(out(sg(t,a,a+i)),1-io(sg(t,b-o,b)));
const R=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const hx=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));
const mix=(a,b,k)=>{const A=hx(a),B=hx(b);return '#'+A.map((v,i)=>Math.round(L(v,B[i],k)).toString(16).padStart(2,'0')).join('')};
const al=(c,a)=>{const h=hx(c);return `rgba(${h},${a})`};
function S(f){g.save();f();g.restore()}
function rr(x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function circ(x,y,r){g.beginPath();g.arc(x,y,r,0,TAU)}
function glow(x,y,r,c,a){if(a<=0)return;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,al(c,a));q.addColorStop(.35,al(c,a*.42));q.addColorStop(1,al(c,0));g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
function lin(x0,y0,x1,y1,...cs){const q=g.createLinearGradient(x0,y0,x1,y1);cs.forEach((c,i)=>q.addColorStop(i/(cs.length-1),c));return q}
function txt(s,x,y,size,color,o={}){g.font=`${o.w||700} ${size}px ${o.f||'Fredoka'}`;g.textAlign=o.a||'center';g.textBaseline=o.b||'alphabetic';g.fillStyle=color;g.fillText(s,x,y)}

/* ---------- DUNIA ---------- */
const MOOD={
 dusk:{sky:['#7FB4EA','#B9BDF2','#F6B6D3','#FFDCD6'],h:['#C9A6DC','#A985C9','#7D62B0','#5B4691'],star:.35},
 night:{sky:['#12163A','#1F2354','#393068','#5F4483'],h:['#38316B','#2A2759','#1D1D47','#141536'],star:1},
 dawn:{sky:['#8FC8F4','#BFE0FA','#FBD3E0','#FFF1EC'],h:['#C3DDF6','#F9CADB','#F4A3C0','#E9799F'],star:0}};
const lerpM=(a,b,k)=>({sky:a.sky.map((c,i)=>mix(c,b.sky[i],k)),h:a.h.map((c,i)=>mix(c,b.h[i],k)),star:L(a.star,b.star,k)});
const hill=(x,i)=>[Math.sin(x*.0031+1)*70+Math.sin(x*.0071)*26, Math.sin(x*.0037+2.4)*60+Math.sin(x*.009+1)*18, Math.sin(x*.0029+4)*42+Math.sin(x*.008)*12, Math.sin(x*.0022)*16][i];
const BASE=[1020,1130,1235,1345], PAR=[.12,.28,.55,1];
const groundY=x=>BASE[3]+hill(x,3);
function cloud(x,y,s,a,c){S(()=>{g.translate(x,y);g.scale(s,s);g.globalAlpha=a;g.fillStyle=lin(0,-90,0,60,'#FFFFFF',c);g.beginPath();
 [[-120,10,55],[-60,-28,72],[20,-48,88],[98,-12,66],[150,18,44]].forEach(([a,b,r])=>{g.moveTo(a+r,b);g.arc(a,b,r,0,TAU)});g.roundRect(-172,2,365,62,31);g.fill()})}
function tuft(x,y,s,c,k,t){S(()=>{g.translate(x,y);g.scale(s,s);g.rotate(Math.sin(t*1.5+x)*.05);g.lineCap='round';g.strokeStyle=al(c,.8);g.lineWidth=5;
 for(const[a,b]of[[-16,-34],[0,-52],[16,-36]]){g.beginPath();g.moveTo(0,4);g.quadraticCurveTo(a*.3,b*.6,a,b);g.stroke()}
 const F=k?PP:BB;for(const[a,b]of[[-16,-34],[0,-54],[16,-38]]){g.fillStyle=F;for(let i=0;i<5;i++){circ(a+Math.cos(i*TAU/5)*8,b+Math.sin(i*TAU/5)*8,7);g.fill()}g.fillStyle='#FFF3B8';circ(a,b,5);g.fill()}})}
function world(m,cam,t,o={}){
 g.fillStyle=lin(0,0,0,1250,...m.sky);g.fillRect(0,0,W,H);
 if(m.star>0)for(let i=0;i<90;i++){const x=R(i)*W,y=R(i+200)*1000,r=1+R(i+99)*2.6;g.globalAlpha=m.star*(.35+.65*Math.abs(Math.sin(t*(.6+R(i+5))+i)));g.fillStyle='#fff';circ(x,y,r);g.fill()}g.globalAlpha=1;
 const mx=o.mx??760,my=o.my??840,mr=o.mr??250; // bulan / matahari pagi
 glow(mx,my,mr*2.5,o.sun?'#FFFFFF':'#FFE3EC',.55);g.fillStyle=lin(mx-mr,my-mr,mx+mr,my+mr,'#FFFFFF',o.sun?'#FFE9DC':'#FFD3E2');g.globalAlpha=o.ma??.95;circ(mx,my,mr);g.fill();
 if(!o.sun){g.globalAlpha=(o.ma??.95)*.35;g.fillStyle='#F3AFCB';[[-90,-60,42],[50,40,60],[-40,110,30],[110,-90,26]].forEach(([a,b,r])=>{circ(mx+a*mr/250,my+b*mr/250,r*mr/250);g.fill()})}g.globalAlpha=1;
 const ca=1-m.star*.75;for(let i=0;i<5;i++){const x=((R(i+40)*1700+t*(9+i*4)-cam*.06*(1+i*.3))%1700+1700)%1700-300;cloud(x,330+i*150+R(i)*60,.65+R(i+3)*.75,ca*(.55+.1*i),i%2?'#FFD9E6':'#D5E9FA')}
 for(let i=0;i<4;i++){g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+20;x+=20)g.lineTo(x,BASE[i]+hill(x+cam*PAR[i],i));g.lineTo(W+20,H);g.fillStyle=lin(0,BASE[i]-60,0,BASE[i]+(i==3?560:330),mix(m.h[i],'#FFFFFF',.16),m.h[i]);g.fill();
  if(i==1||i==2){const step=i==1?170:260,off=cam*PAR[i];for(let k=Math.floor(off/step)-1;k<(off+W)/step+1;k++){const wx=k*step+R(k+i*50)*110,x=wx-off,y=BASE[i]+hill(wx,i),s=(i==1?.55:.9)*(.8+R(k+7)*.5);
    g.fillStyle=lin(0,y-150*s,0,y,mix(m.h[i],k%2?'#CFE6F7':'#FFE1EB',.55),mix(m.h[i],m.h[Math.min(i+1,3)],.25));g.strokeStyle=mix(m.h[i],m.h[3],.5);g.lineWidth=9*s;g.beginPath();g.moveTo(x,y+12);g.lineTo(x,y-60*s);g.stroke();g.beginPath();g.ellipse(x,y-110*s,46*s,72*s,Math.sin(t*.8+k)*.03,0,TAU);g.fill()}}}
 // laluan & bunga
 g.beginPath();for(let x=0;x<=W;x+=20)g.lineTo(x,groundY(x+cam)+34);for(let x=W;x>=0;x-=20)g.lineTo(x,groundY(x+cam)+112+Math.sin((x+cam)*.01)*8);g.fillStyle=al('#FFFFFF',.17+.2*(1-m.star));g.fill();
 for(let k=Math.floor(cam/150)-1;k<(cam+W)/150+1;k++){const wx=k*150+R(k+70)*90;g.globalAlpha=1-m.star*.6;tuft(wx-cam,groundY(wx)+10,.6+R(k)*.4,'#5AA49A',k%2,t)}g.globalAlpha=1;fore(t,cam,m);
}
function fore(t,cam,m){for(let k=Math.floor(cam*1.35/210)-1;k<(cam*1.35+W)/210+1;k++){const x=k*210+R(k+900)*120-cam*1.35,y=1800+R(k+33)*130;S(()=>{g.globalAlpha=1-m.star*.55;tuft(x,y,1.7+R(k+4)*.9,mix(m.h[3],'#4E8F95',.55),k%2,t)})}
 g.fillStyle=lin(0,1650,0,H,al(m.h[3],0),al(mix(m.h[3],'#4A2B6F',.35),.5));g.fillRect(0,1650,W,H-1650)}
function motes(t,a,c,n=34){for(let i=0;i<n;i++){const x=(R(i+300)*W+Math.sin(t*.5+i)*50),y=((R(i+400)*1500-t*(14+R(i)*26))%1500+1500)%1500;glow(x,y,10+R(i+8)*16,c,a*(.35+.65*Math.abs(Math.sin(t*1.2+i))))}}

/* ---------- WATAK (reka bentuk asli) ---------- */
function limb(x1,y1,x2,y2,l,bend,w,c){let d=Math.hypot(x2-x1,y2-y1),m=l*2-.5;if(d>m){x2=x1+(x2-x1)*m/d;y2=y1+(y2-y1)*m/d;d=m}
 const h=Math.sqrt(Math.max(0,l*l-d*d/4)),ex=(x1+x2)/2-(y2-y1)/d*h*bend,ey=(y1+y2)/2+(x2-x1)/d*h*bend;g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(x1,y1);g.quadraticCurveTo(ex,ey,x2,y2);g.stroke();return[x2,y2]}
// Cermin mata identiti Yanaqila. 'A' = disangkut atas kepala, 'B' = dipakai, tangkai di luar tudung
const SPEC='A';
function specs(x,y,mode){g.lineCap=g.lineJoin='round';const A=mode=='A',Y=A?-459:y,rx=A?30:25,ry=A?21:25,d=A?35:29,X=A?x-7:x;
 g.strokeStyle=INK;g.lineWidth=6;for(const q of[-1,1]){g.beginPath();g.moveTo(X+q*(d+rx-1),Y-3);A?g.quadraticCurveTo(X+q*88,Y+18,X+q*93,Y+62):g.quadraticCurveTo(X+q*76,Y-9,X+q*(q<0?107:82),Y+4);g.stroke()}
 for(const q of[-1,1]){g.beginPath();g.ellipse(X+q*d,Y,rx,ry,A?q*.12:0,0,TAU);g.fillStyle=A?lin(0,Y-ry,0,Y+ry,'rgba(225,242,255,.92)','rgba(160,208,243,.85)'):'rgba(225,242,255,.22)';g.fill();g.lineWidth=5.5;g.stroke();
  g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=4;g.beginPath();g.moveTo(X+q*d-rx*.5,Y-ry*.1);g.lineTo(X+q*d-rx*.15,Y-ry*.55);g.stroke();g.strokeStyle=INK}
 g.lineWidth=6;g.beginPath();g.moveTo(X-d+rx-2,Y-3);g.quadraticCurveTo(X,Y-10,X+d-rx+2,Y-3);g.stroke()}
function girl(o){const t=o.t,w=o.walk,ph=w??0,mv=w!=null,bob=mv?Math.abs(Math.sin(ph))*-9:Math.sin(t*2.1+(o.x||0))*2.5;
 const C=Object.assign({hij:'#E0567F',hij2:'#F49BB8',top:'#FFF7FA',skirt:'#8FC4EC',skirt2:'#5FA5DB',skin:'#F9D3BC'},o.c);let hand;
 S(()=>{g.translate(o.x,o.y);g.scale((o.s||1)*(o.flip?-1:1),o.s||1);
  g.fillStyle='rgba(60,25,70,.16)';g.beginPath();g.ellipse(0,4,92,14,0,0,TAU);g.fill();
  // kasut
  for(const k of[1,-1]){const a=mv?Math.sin(ph+(k>0?0:Math.PI)):0,fx=k*22+a*40,fy=mv?-Math.max(0,Math.cos(ph+(k>0?0:Math.PI)))*20:0;S(()=>{g.translate(fx,fy);g.rotate(mv?-a*.2:0);g.fillStyle='#F3C2A7';g.fillRect(-9,-44,18,30);g.fillStyle='#fff';g.beginPath();g.moveTo(-20,0);g.lineTo(-20,-26);g.quadraticCurveTo(4,-34,12,-18);g.quadraticCurveTo(38,-15,36,0);g.closePath();g.fill();g.fillStyle=C.hij2;g.fillRect(-20,-6,56,6)})}
  g.translate(0,bob);
  const lean=o.lean||(mv?.035:0);g.rotate(lean);
  // hujung tudung di belakang, ditiup angin
  const wd=Math.sin(t*2.6)*12,ts=mv?1.35:1;g.fillStyle=lin(-150,-330,-40,-200,C.hij2,C.hij);g.beginPath();g.moveTo(-34,-338);g.bezierCurveTo(-90*ts,-320+wd*.5,-108*ts,-270+wd,-138*ts,-236+wd);g.bezierCurveTo(-104*ts,-216+wd,-66,-210,-26,-240);g.closePath();g.fill();
  // tangan belakang
  if(o.back){const h=limb(-38,-260,o.back[0],o.back[1],62,o.bbend??-1,30,mix(C.top,'#D9B9D6',.45));g.fillStyle=C.skin;circ(h[0],h[1],14);g.fill()}
  // skirt
  const sw=mv?Math.sin(ph)*16:Math.sin(t*1.7)*4;g.fillStyle=lin(-80,0,90,0,C.skirt,C.skirt2);g.beginPath();g.moveTo(-42,-222);g.bezierCurveTo(-56,-150,-84+sw*.4,-90,-92+sw,-30);g.quadraticCurveTo(sw,-8,92+sw*.7,-30);g.bezierCurveTo(80,-90,56,-150,42,-222);g.closePath();g.fill();
  g.strokeStyle=al('#FFFFFF',.35);g.lineWidth=5;g.lineCap='round';for(const q of[-44,-6,36]){g.beginPath();g.moveTo(q*.6,-165);g.quadraticCurveTo(q*.9+sw*.3,-100,q+sw,-38);g.stroke()}
  // baju
  g.fillStyle=lin(-50,-300,60,-200,C.top,mix(C.top,PP,.7));g.beginPath();g.moveTo(-46,-300);g.quadraticCurveTo(-58,-250,-54,-196);g.quadraticCurveTo(0,-182,54,-196);g.quadraticCurveTo(58,-250,46,-300);g.closePath();g.fill();
  // tangan depan
  if(o.front){const h=limb(40,-258,o.front[0],o.front[1],62,o.fbend??1,31,mix(C.top,PP,.75));g.fillStyle=C.skin;circ(h[0],h[1],15);g.fill();if(o.hold)S(()=>{g.translate(h[0],h[1]);o.hold()});hand=h}
  // kepala
  const tilt=(o.tilt||0)+Math.sin(t*1.3)*.012;S(()=>{g.translate(0,-318);g.rotate(tilt);g.translate(0,318);
   g.fillStyle=lin(-80,-480,90,-260,C.hij2,C.hij);g.beginPath();g.moveTo(2,-482);g.bezierCurveTo(-74,-484,-106,-426,-98,-370);g.bezierCurveTo(-94,-332,-86,-290,-66,-262);g.quadraticCurveTo(4,-214,70,-260);g.bezierCurveTo(92,-296,98,-336,100,-376);g.bezierCurveTo(104,-436,72,-482,2,-482);g.fill();
   g.fillStyle=al(mix(C.hij,'#6B1F48',.35),.35);g.beginPath();g.ellipse(9,-378,75,77,0,0,TAU);g.fill();
   const fx=11;g.fillStyle=lin(0,-450,0,-310,mix(C.skin,'#FFFFFF',.25),C.skin);g.beginPath();g.moveTo(fx-68,-388);g.bezierCurveTo(fx-68,-462,fx+68,-462,fx+68,-388);g.bezierCurveTo(fx+68,-338,fx+30,-312,fx,-312);g.bezierCurveTo(fx-30,-312,fx-68,-338,fx-68,-388);g.fill();
   // lipatan tudung
   g.strokeStyle=al('#FFFFFF',.38);g.lineWidth=5;g.beginPath();g.moveTo(-70,-318);g.quadraticCurveTo(-30,-268,44,-268);g.stroke();g.beginPath();g.moveTo(-84,-398);g.quadraticCurveTo(-80,-464,-14,-471);g.stroke();
   g.strokeStyle=al(mix(C.hij,'#6B1F48',.4),.45);g.beginPath();g.moveTo(74,-338);g.quadraticCurveTo(30,-282,-52,-284);g.stroke();
   // muka
   const ex=o.eye||'open',lk=(o.look||0)*5,bl=((t+(o.x||0)*.01)%3.4)<.13;
   for(const q of[-1,1]){const x=fx+5+q*29,y=-383;g.lineCap='round';
    if(ex=='happy'||bl&&ex!='sad'){g.strokeStyle=INK;g.lineWidth=6;g.beginPath();ex=='happy'?g.arc(x,y+5,12,Math.PI*1.1,Math.PI*1.9):(g.moveTo(x-10,y+3),g.lineTo(x+10,y+3));g.stroke()}
    else if(ex=='sad'){g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.arc(x,y-3,12,Math.PI*.12,Math.PI*.88);g.stroke()}
    else{g.fillStyle=INK;g.beginPath();g.ellipse(x+lk,y,10.5,14.5,0,0,TAU);g.fill();g.fillStyle='#fff';circ(x+lk+3.5,y-5.5,4.4);g.fill();circ(x+lk-3.5,y+5,2.2);g.fill();g.strokeStyle=INK;g.lineWidth=4.5;g.beginPath();g.moveTo(x+q*8+lk,y-9);g.quadraticCurveTo(x+q*13+lk,y-10,x+q*17+lk,y-14);g.stroke()}
    g.strokeStyle=al(INK,.6);g.lineWidth=4.5;g.beginPath();const by=y-31,k=ex=='sad'?7:3;g.moveTo(x-10,by+(q<0?k:-k*.6));g.quadraticCurveTo(x,by-5,x+10,by+(q<0?-k*.6:k));g.stroke();
    g.fillStyle=al('#F2789B',.42);g.beginPath();g.ellipse(x+q*13,y+27,14,9,0,0,TAU);g.fill()}
   g.strokeStyle=INK;g.lineWidth=5;g.beginPath();const mo=o.mouth||'smile',X=fx+5,Y=-346;
   if(mo=='smile'){g.arc(X,Y-7,13,.2*Math.PI,.8*Math.PI);g.stroke()}else if(mo=='sad'){g.arc(X,Y+13,12,1.2*Math.PI,1.8*Math.PI);g.stroke()}
   else if(mo=='open'){g.fillStyle='#B8365F';g.moveTo(X-16,Y-6);g.quadraticCurveTo(X,Y-10,X+16,Y-6);g.quadraticCurveTo(X+12,Y+15,X,Y+15);g.quadraticCurveTo(X-12,Y+15,X-16,Y-6);g.fill();g.fillStyle='#fff';g.fillRect(X-10,Y-6,20,5)}
   else{g.ellipse(X,Y+1,6,8,0,0,TAU);g.fillStyle='#B8365F';g.fill()}
   const sp=o.spec||(o.c?null:SPEC);if(sp)specs(fx+5,-382,sp);
  });
 });return hand}
function flame(x,y,s,t,a=1,gl=1){if(s<=0)return;S(()=>{g.translate(x,y);g.globalAlpha=a;glow(0,-40*s,230*s,'#FFB48F',.75*gl);g.scale(s,s);const f=Math.sin(t*17)*4+Math.sin(t*29)*3;
 for(const[k,c]of[[1,'#F0668C'],[.72,'#FFA988'],[.42,'#FFF3C9']]){g.fillStyle=c;g.beginPath();g.moveTo(f*k,-104*k);g.bezierCurveTo(30*k+f*k,-62*k,38*k,-30*k,24*k,-8*k);g.quadraticCurveTo(0,10*k,-24*k,-8*k);g.bezierCurveTo(-38*k,-30*k,-24*k+f*k,-52*k,f*k,-104*k);g.fill()}})}
function match(x,y,s,fl,t,burn=0){S(()=>{g.translate(x,y);g.scale(s,s);g.fillStyle=lin(-8,0,8,0,'#FFE8D2','#E5B795');rr(-7,-120,14,190,6);g.fill();if(burn>0){g.fillStyle=lin(0,-120,0,-120+130*burn+30,'#3A2436','#3A2436','rgba(58,36,54,0)');rr(-7,-120,14,130*burn+30,6);g.fill()}g.fillStyle=mix(PINK,'#3A2436',burn);g.beginPath();g.ellipse(0,-122,14,19,0,0,TAU);g.fill();flame(0,-122,fl,t)})}
function smoke(x,y,t,a,s=1){g.lineCap='round';for(let k=0;k<2;k++){g.beginPath();for(let i=0;i<=26;i++){const q=i/26,yy=y-q*330*s*cl(t),xx=x+Math.sin(q*7-t*2.4+k*1.7)*(8+58*q)*s;i?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.strokeStyle=al('#E9DDF7',.32*a);g.lineWidth=(k?7:14)*s;g.stroke()}}
function lamp(x,y,s,on,t){S(()=>{g.translate(x,y);g.scale(s,s);glow(0,66,DAY?170:260,DAY?'#FFF0D2':'#FFCFA8',(DAY?.6:.85)*on);g.strokeStyle=BLUE;g.lineWidth=6;g.beginPath();g.arc(0,20,23,Math.PI,0);g.stroke();
 g.fillStyle=lin(-36,0,36,0,'#7DBBE8',BLUE);rr(-32,18,64,16,7);g.fill();rr(-37,104,74,18,8);g.fill();g.fillStyle=al(on>.02?'#FFF1D6':'#BFD9F2',.35+.55*on);rr(-30,32,60,74,16);g.fill();flame(0,99,.5*on*(1+Math.sin(t*7)*.04),t,1,DAY?.25:1);
 g.strokeStyle=al('#FFFFFF',.7);g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(-19,48);g.lineTo(-19,80);g.stroke()})}
function sparkle(x,y,r,c,a=1){g.globalAlpha=a;g.fillStyle=c;g.beginPath();for(let i=0;i<4;i++){const q=i*TAU/4;g.lineTo(x+Math.cos(q)*r,y+Math.sin(q)*r);g.quadraticCurveTo(x,y,x+Math.cos(q+TAU/4)*r,y+Math.sin(q+TAU/4)*r)}g.fill();g.globalAlpha=1}
function heart(x,y,s,c,a=1){S(()=>{g.translate(x,y);g.scale(s,s);g.globalAlpha=a;g.fillStyle=c;g.beginPath();g.moveTo(0,28);g.bezierCurveTo(-46,-4,-30,-36,-8,-28);g.quadraticCurveTo(0,-25,0,-14);g.quadraticCurveTo(0,-25,8,-28);g.bezierCurveTo(30,-36,46,-4,0,28);g.fill()})}

/* ---------- IKON 3 RUTIN ---------- */
function iGlass(k,t){g.fillStyle=al('#FFFFFF',.75);g.beginPath();g.moveTo(-58,-84);g.lineTo(58,-84);g.lineTo(44,84);g.quadraticCurveTo(0,96,-44,84);g.closePath();g.fill();S(()=>{g.clip();const y=84-138*k;g.fillStyle=lin(0,y,0,90,'#A8D7F8',BLUE);g.beginPath();g.moveTo(-70,100);for(let x=-70;x<=70;x+=7)g.lineTo(x,y+Math.sin(x*.07+t*6)*5);g.lineTo(70,100);g.fill();g.fillStyle=al('#FFFFFF',.6);for(let i=0;i<5;i++){circ(-28+i*14,80-((t*60+i*37)%(130*k+1)),4+i%3);g.fill()}});g.strokeStyle='#fff';g.lineWidth=7;g.lineJoin='round';g.beginPath();g.moveTo(-58,-84);g.lineTo(-44,84);g.quadraticCurveTo(0,96,44,84);g.lineTo(58,-84);g.stroke()}
function iEgg(k,t){g.fillStyle='#fff';circ(0,10,92);g.fill();g.strokeStyle=BB;g.lineWidth=8;circ(0,10,74);g.stroke();
 S(()=>{g.translate(-20,2);g.scale(back(cl(k*1.6)),back(cl(k*1.6)));g.fillStyle='#FFFDF6';g.shadowColor='rgba(74,43,63,.2)';g.shadowBlur=12;g.beginPath();g.ellipse(0,0,46,37,.3,0,TAU);g.fill();g.shadowBlur=0;g.fillStyle=lin(0,-20,0,20,'#FFD978','#FFB45C');circ(2,0,19);g.fill();g.fillStyle='#fff';circ(-4,-7,5);g.fill()});
 S(()=>{const q=back(cl(k*1.6-.4));g.translate(32,38);g.scale(q,q);g.fillStyle='#7CC6A0';for(const[a,b]of[[-14,0],[12,-6],[2,-20]]){circ(a,b,16);g.fill()}g.fillStyle='#5AA982';rr(-5,4,11,24,5);g.fill()});
 S(()=>{const q=back(cl(k*1.6-.6));g.translate(34,-28);g.scale(q,q);g.fillStyle=PINK;circ(0,0,15);g.fill();g.fillStyle='#F9A8BF';circ(0,0,9);g.fill()})}
function iShoe(k,t){S(()=>{g.rotate(-.12+Math.sin(t*6)*.07);g.translate(0,Math.abs(Math.sin(t*6))*-10);g.fillStyle=lin(-80,-50,80,50,'#F58CAC',PINK);g.beginPath();g.moveTo(-84,38);g.lineTo(-80,-42);g.quadraticCurveTo(-52,-26,-24,-46);g.quadraticCurveTo(6,0,56,4);g.quadraticCurveTo(94,10,92,40);g.closePath();g.fill();g.fillStyle='#fff';rr(-90,34,186,24,12);g.fill();g.fillStyle=BB;rr(-90,48,186,10,5);g.fill();g.strokeStyle='#fff';g.lineWidth=8;g.lineCap='round';for(const x of[-14,6,26]){g.beginPath();g.moveTo(x,-26+(x+14)*.55);g.lineTo(x-16,-6+(x+14)*.4);g.stroke()}});
 g.strokeStyle='#fff';g.lineWidth=7;g.lineCap='round';for(let i=0;i<3;i++){const q=(t*1.6+i*.33)%1;g.globalAlpha=1-q;g.beginPath();g.moveTo(-104-q*40,-24+i*28);g.lineTo(-132-q*50,-24+i*28);g.stroke()}g.globalAlpha=1}

/* ---------- SARI KATA & JENAMA ---------- */
function caption(t){const l=LINES.find(l=>t>=l[0]-.06&&t<l[1]+.1);if(!l)return;
 const raw=l[2].split(' ');let on=false;const ws=raw.map(w=>{let k=on;if(w[0]=='*'){k=true;on=true}if(/\*[.,!?]*$/.test(w)&&(w.length>1))on=false;return{s:w.replace(/\*/g,''),k}});
 const tot=ws.reduce((a,w)=>a+w.s.length+2,0);let acc=0;ws.forEach(w=>{w.t0=l[0]+(l[1]-l[0])*.86*acc/tot;acc+=w.s.length+2;w.t1=l[0]+(l[1]-l[0])*.86*acc/tot});
 const sz=50,sp=14;g.font=`700 ${sz}px Poppins`;ws.forEach(w=>w.w=g.measureText(w.s).width+(w.k?30:0));
 let rows=[[]],rw=[0];for(const w of ws){let i=rows.length-1;if(rw[i]&&rw[i]+w.w+sp>850){rows.push([]);rw.push(0);i++}rows[i].push(w);rw[i]+=w.w+(rw[i]?sp:0)}
 const lh=76,bw=Math.max(...rw)+76,bh=rows.length*lh+40,cy=1448+bh/2,e=back(sg(t,l[0]-.06,l[0]+.2)),a=1-sg(t,l[1]+.02,l[1]+.1);
 S(()=>{g.globalAlpha=a*cl(e);g.translate(W/2,cy);g.scale(.92+.08*e,.92+.08*e);g.shadowColor='rgba(60,20,60,.22)';g.shadowBlur=34;g.shadowOffsetY=12;g.fillStyle='rgba(255,255,255,.96)';rr(-bw/2,-bh/2,bw,bh,44);g.fill();g.shadowColor='transparent';
  rows.forEach((r,i)=>{let x=-rw[i]/2;const y=-bh/2+20+lh*i+lh/2;for(const w of r){const k=sg(t,w.t0-.04,w.t0+.14),act=t>=w.t0-.04;
   if(w.k){S(()=>{g.translate(x+w.w/2,y);const q=back(k);g.fillStyle=PINK;g.globalAlpha*=cl(k*3);rr(-w.w/2*q,-31,w.w*q,62,19);g.fill()})}
   txt(w.s,x+w.w/2,y+3-(act&&t<w.t1?Math.sin(k*Math.PI)*8:0),sz,w.k?(act?'#fff':'#D9B7C6'):(act?INK:'#CBB6C4'),{f:'Poppins',b:'middle'});x+=w.w+sp}})})}
function brand(t,light){g.globalAlpha=.92;const c=light?'#fff':INK;heart(388,168,.55,light?PP:PINK);txt('@yanaqila.fitdiary',414,180,32,c,{w:600,f:'Poppins',a:'left'});g.globalAlpha=1}
function title(rows,y,size,t,t0,color,hl,o={}){rows.forEach((r,i)=>{const k=back(sg(t,t0+i*.13,t0+.45+i*.13));if(k<=0)return;S(()=>{g.translate(W/2,y+i*size*1.08);g.scale(.8+.2*k,.8+.2*k);g.globalAlpha=cl(k)*(o.a??1);g.shadowColor=o.sh||'rgba(80,30,90,.28)';g.shadowBlur=26;g.shadowOffsetY=6;txt(r.replace('*',''),0,0,size,r[0]=='*'?hl:color)})})}

/* ---------- BABAK ---------- */
function s1(t){const m=lerpM(MOOD.dusk,MOOD.night,.12*sg(t,0,4.4));const z=1.0+.07*io(sg(t,0,4.5));S(()=>{g.translate(W/2,1100);g.scale(z,z);g.translate(-W/2,-1100);world(m,60,t,{mx:540,my:905,mr:300});motes(t,.5,'#FFFFFF');
  const nod=Math.sin(t*1.2)*.03;let x=540,y=groundY(600)+62;girl({x,y,s:1.02,t,tilt:.07+nod,eye:t<2?'open':'sad',look:.8,mouth:t<2?'o':'sad',back:[-50,-190],front:[112,-240],hold:()=>{g.rotate(.1);match(0,-30,.62,.62+.05*Math.sin(t*9),t)}})});
 title(['Awak bukan *malas.'.split(' *')[0],'*malas.'],385,142,t,-1,'#FFFFFF','#FFFFFF');
 S(()=>{const k=sg(t,2.15,2.5);if(k>0){g.globalAlpha=out(k);const q=back(k);g.translate(W/2,632);g.scale(q,q);g.rotate(-.025);g.font='700 54px Fredoka';const w=g.measureText('cuma penat buat sorang-sorang').width+72;g.fillStyle=PINK;rr(-w/2,-46,w,92,46);g.fill();txt('cuma penat buat sorang-sorang',0,2,54,'#fff',{b:'middle'})}});
 // garis coret pada 'malas'
 const k=io(sg(t,1.15,1.6));if(k>0){g.strokeStyle=PINK;g.lineWidth=17;g.lineCap='round';g.beginPath();g.moveTo(335,502);g.quadraticCurveTo(540,474,335+410*k,494);g.stroke()}
}
function s2(t){const k=sg(t,4.4,9.2),m=lerpM(MOOD.dusk,MOOD.night,.12+.75*k);world(m,60+260*io(k),t,{mx:540-60*k,my:905+40*k,mr:300-50*k});motes(t,.35,'#FFFFFF');
 title(['Seminggu awak, kan?'],345,78,t,4.5,'#fff','#fff');
 const D=[['ISN','semangat',4.6,1.05],['RAB','penat',6.1,.42],['JUM','hilang',7.5,0]],n=t<6.1?0:t<7.5?1:2;
 D.forEach(([d,s,a,f],i)=>{const q=back(sg(t,a-.12,a+.4));if(q<=0)return;const x=212+i*328,y=650+Math.sin(t*1.4+i)*8;S(()=>{g.translate(x,y);g.scale(q,q);g.rotate([-.05,.02,.05][i]);const act=i==n;if(!act)g.scale(.93,.93);g.shadowColor='rgba(30,10,60,.35)';g.shadowBlur=40;g.shadowOffsetY=18;g.fillStyle=lin(0,-210,0,220,'#FFFFFF',i%2?PP:BB);rr(-146,-215,292,430,40);g.fill();g.shadowColor='transparent';
   g.fillStyle=i%2?PINK:BLUE;g.beginPath();g.roundRect(-146,-215,292,92,[40,40,0,0]);g.fill();txt(d,0,-166,54,'#fff',{b:'middle'});for(const h of[-80,80]){g.fillStyle='#fff';rr(h-8,-238,16,44,8);g.fill()}
   const die=i==2?1-sg(t,a+.35,a+.75):1,fl=i==2?.42*die:f;match(0,74,.95,fl,t+i,i==2?1:i==1?.45:0);if(i==2&&t>a+.6)smoke(0,-48,t-a-.6,1-sg(t,a+1.2,a+1.7),.42);txt(s,0,182,42,INK,{w:600})})});
 girl({x:540,y:groundY(860)+66,s:.86,t,tilt:[0,.07,.14][n],eye:n?'sad':'happy',mouth:n?'sad':'smile',back:n?[-52,-175]:[-128,-330],front:n?[56,-165]:[132,-340],bbend:n?-1:1,fbend:n?-1:1});
}
function s3(t){world(MOOD.night,320,t,{mx:480,my:945,mr:240,ma:.35});const z=1+.1*sg(t,9.3,13.3);
 g.fillStyle=al('#0E1030',.5);g.fillRect(0,0,W,H);const life=t<13.35?1:0,burn=sg(t,9.7,13.3),strike=back(sg(t,9.35,9.75)),fl=strike*(1+.55*Math.sin(cl((t-9.7)/2.4)*Math.PI))*(1-.62*sg(t,12.4,13.3))*(1-sg(t,13.3,13.42));
 glow(540,900,1000*fl,'#F58CAC',.55);S(()=>{g.translate(540,1130);g.scale(z*.95,z*.95);g.rotate(Math.sin(t*1.1)*.02);match(0,30,3.1,0,t,burn);flame(0,-346,2.2*fl,t)});
 if(fl>.3)for(let i=0;i<26;i++){const q=(t*.55+R(i))%1;glow(540+Math.sin(i*9+q*5)*(60+240*q),800-q*480,12,'#FFC7A6',(1-q)*fl*.9)}
 if(t>13.35)smoke(540,745,(t-13.35)*1.1,1-sg(t,14.5,15.2),1.25);
 const a=t<13.35?1:1-.78*sg(t,13.35,13.6);title(['Motivasi =','mancis'],320,112,t,9.45,'#fff','#fff',{a,sh:'rgba(224,86,127,.9)'});}
function walkCam(t){return 320+ (t<20.7?0:t<30?(io(sg(t,20.7,21.6))*0+ (t-20.7)*235):9.3*235+(cl(t,30,35.1)-30)*150)}
const POST=[[21.0,'Segelas air','lepas bangun',iGlass],[23.9,'Protein','masa sarapan',iEgg],[26.8,'Jalan 10 minit','setiap hari',iShoe]];
function dawnWorld(t){const cam=walkCam(t);world(MOOD.dawn,cam,t,{sun:1,mx:760-(t-15)*4,my:800,mr:190});motes(t,.55,'#FFFFFF')}
function s4(t){world(MOOD.night,320,t,{mx:480,my:945,mr:240,ma:.35});g.fillStyle=al('#0E1030',.5*(1-sg(t,15.2,16.4)));g.fillRect(0,0,W,H);
 const gx=540,gy=groundY(860)+64,on=out(sg(t,15.5,16.4)),r=1500*io(sg(t,17.7,19.3)),lx=gx+112,ly=gy-170;
 if(r>0){S(()=>{circ(lx,ly,r);g.clip();dawnWorld(t)});for(const[w,a]of[[46,.25],[16,.8]]){g.strokeStyle=al('#FFFFFF',a*(1-sg(r,900,1500)));g.lineWidth=w;circ(lx,ly,r);g.stroke()}}
 glow(lx,ly,420,'#FFC7A6',.6*on*(1-.6*sg(t,18.5,19.5)));motes(t,.5*on,'#FFD9C4',24);
 girl({x:gx,y:gy,s:1,t,tilt:.08*(1-sg(t,17,17.6)),eye:t<15.9?'sad':t<18.3?'open':'happy',look:.8,mouth:t<16?'sad':t<17.7?'smile':'open',back:[-50,-190],front:[108,-245],hold:()=>lamp(0,6,1,on,t)});
 const d=t>18.3;if(!d)title(['Tak perlu','api besar.'],360,118,t,15.55,'#fff','#fff',{a:1-sg(t,17.55,17.8)});
 title(['Cuma lampu','*yang kekal menyala.'],360,98,t,18.85,INK,PINK,{sh:'rgba(255,255,255,.9)'});
 for(let i=0;i<14;i++){const q=sg(t,18+i*.05,19.3+i*.05);if(q>0&&q<1)sparkle(lx+Math.cos(i*2.4)*q*560,ly+Math.sin(i*2.4)*q*640,26*(1-q)+8,i%2?'#fff':PINK,1-q)}}
function s5(t){dawnWorld(t);const cam=walkCam(t);
 POST.forEach(([a,h,s,ic],i)=>{const wx=320+(a+1.3-20.7)*235+790,x=wx-cam,y=groundY(wx)+26,on=back(sg(t,a+.1,a+.6));if(x<-250||x>1400)return;
  g.fillStyle=lin(x-9,0,x+9,0,'#7DBBE8',BLUE);rr(x-8,y-430,16,430,8);g.fill();rr(x-34,y-14,68,20,10);g.fill();g.strokeStyle=BLUE;g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(x,y-420);g.quadraticCurveTo(x,y-470,x-56,y-462);g.stroke();lamp(x-58,y-462,1.05,cl(on),t+i)});
 const mv=t<35,ph=t*7.2;
 POST.forEach(([a,h,s,ic],i)=>{const k=back(sg(t,a-.05,a+.45)),o=io(sg(t,a+2.55,a+2.85));if(k<=0||o>=1)return;S(()=>{g.translate(W/2-900*o,560+Math.sin(t*1.6)*8);g.scale(k,k);g.rotate((1-k)*.3);
   g.shadowColor='rgba(224,86,127,.28)';g.shadowBlur=60;g.shadowOffsetY=22;g.fillStyle='rgba(255,255,255,.95)';rr(-400,-190,800,380,64);g.fill();g.shadowColor='transparent';g.fillStyle=lin(-370,-160,-60,160,i%2?PP:BB,i%2?'#F9B4CB':'#9CCBF0');rr(-368,-158,316,316,48);g.fill();
   S(()=>{g.translate(-210,0);g.scale(1.25,1.25);ic(out(sg(t,a+.2,a+1.4)),t)});g.fillStyle=i%2?PINK:BLUE;circ(24,-104,38);g.fill();txt(i+1,24,-102,48,'#fff',{b:'middle'});
   g.font='700 64px Fredoka';const fs=Math.min(64,64*360/g.measureText(h).width);txt(h,-12,16,fs,INK,{a:'left'});txt(s,-12,72,38,'#7A4A68',{w:600,f:'Poppins',a:'left'});
   const c=back(sg(t,a+1.35,a+1.75));if(c>0){S(()=>{g.translate(352,-150);g.scale(c,c);g.fillStyle='#fff';circ(0,0,52);g.fill();g.fillStyle=PINK;circ(0,0,43);g.fill();g.strokeStyle='#fff';g.lineWidth=11;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(-18,2);g.lineTo(-5,16);g.lineTo(20,-13);g.stroke()})}})});
 const j=sg(t,29.9,31.6),fx=out(j);const gy=x=>groundY(x+cam)+64;
 if(j>0){title(['Bila ada','*yang teman.'],400,122,t,30.0,INK,PINK,{sh:'rgba(255,255,255,.9)'});
  const x1=L(-150,262,fx),x2=L(1230,818,fx);
  girl({x:x1,y:gy(x1),s:.88,t:t+.7,walk:mv?ph+1:null,eye:'happy',mouth:'open',spec:'B',c:{hij:'#5FA5DB',hij2:'#A9D3F5',skirt:'#F9B4CB',skirt2:'#E98BAA',skin:'#EFC0A2'},back:[-50,-190],front:[92,-225],hold:()=>lamp(0,6,.8,1,t)});
  girl({x:x2,y:gy(x2),s:.88,t:t+1.9,walk:mv?ph+2.2:null,eye:'happy',mouth:'smile',c:{hij:'#B79AE0',hij2:'#DCCBF5',top:'#FFF7FA',skirt:'#FBD3E0',skirt2:'#F3A7C2',skin:'#E2AC8C'},back:[-50,-190],front:[92,-225],hold:()=>lamp(0,6,.8,1,t+1)});
  for(let i=0;i<9;i++){const q=((t-30.5)*.4+R(i+20))%1;if(t>30.8)heart(200+R(i+60)*680+Math.sin(q*6+i)*30,1010-q*460,.5+R(i)*.5,i%2?PINK:'#6FB4E6',Math.sin(q*Math.PI)*.9)}}
 const x=L(400,540,fx);girl({x,y:gy(x),s:.98,t,walk:mv?ph:null,eye:j>.4?'happy':'open',look:1,mouth:'smile',back:[-60+Math.sin(ph)*28,-200],front:[104,-235],hold:()=>lamp(0,6,.95,1,t)});}
function s6(t){const T=35.1;S(()=>{g.translate(0,0);world(MOOD.dawn,walkCam(35.1),t,{sun:1,mx:680,my:800,mr:190});motes(t,.55,'#FFFFFF')});const cam=walkCam(35.1),gy=x=>groundY(x+cam)+64,wv=Math.sin(t*7)*16;
 girl({x:262,y:gy(262),s:.88,t:t+.7,eye:'happy',mouth:'open',spec:'B',c:{hij:'#5FA5DB',hij2:'#A9D3F5',skirt:'#F9B4CB',skirt2:'#E98BAA',skin:'#EFC0A2'},back:[-50,-190],front:[92,-225],hold:()=>lamp(0,6,.8,1,t)});
 girl({x:818,y:gy(818),s:.88,t:t+1.9,eye:'happy',mouth:'smile',flip:1,c:{hij:'#B79AE0',hij2:'#DCCBF5',skirt:'#FBD3E0',skirt2:'#F3A7C2',skin:'#E2AC8C'},back:[-50,-190],front:[92,-225],hold:()=>lamp(0,6,.8,1,t+1)});
 girl({x:540,y:gy(540),s:.98,t,eye:t>39.7?'happy':'open',mouth:'open',back:[-132+wv,-345],bbend:1,front:[92,-205],hold:()=>lamp(0,6,.85,1,t)});
 const end=t>39.75;title(['Nak saya','*teman awak?'],365,122,t,35.3,INK,PINK,{sh:'rgba(255,255,255,.9)',a:1-sg(t,39.5,39.75)});
 const k=back(sg(t,37.3,37.75))*(1-io(sg(t,39.5,39.75)));if(k>0)S(()=>{g.translate(W/2,660);g.scale(k,k);g.shadowColor='rgba(224,86,127,.3)';g.shadowBlur=50;g.shadowOffsetY=16;g.fillStyle='#fff';rr(-360,-68,720,136,68);g.fill();g.shadowColor='transparent';const n=Math.floor(cl((t-37.85)/.55)*3.99),s='NAK'.slice(0,n);
   if(n==0)txt('Tambah komen...',-300,2,42,'#BFA5B5',{w:600,f:'Poppins',a:'left',b:'middle'});else{txt(s,-300,4,68,PINK,{a:'left',b:'middle'});g.font='700 68px Fredoka';const w=g.measureText(s).width;if(n==3)heart(-300+w+50,2,.95*back(sg(t,38.45,38.75)),BLUE);else{g.fillStyle=INK;g.fillRect(-294+w,-28,5,56)}}
   const p=1-.16*Math.sin(sg(t,38.8,39.1)*Math.PI);S(()=>{g.translate(292,0);g.scale(p,p);g.fillStyle=lin(-45,-45,45,45,'#F58CAC',PINK);circ(0,0,50);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(-18,-22);g.lineTo(26,0);g.lineTo(-18,22);g.lineTo(-9,0);g.closePath();g.fill()})});
 if(t>39){for(let i=0;i<16;i++){const q=sg(t,39+i*.03,40.6+i*.05);if(q>0&&q<1)heart(790+Math.sin(i*5+q*4)*(40+R(i)*260)-q*150,650-q*(200+R(i+4)*330),.5+R(i)*.7,i%2?PINK:'#6FB4E6',1-q)}}
 if(end){title(['follow, like, share'],400,80,t,39.75,INK,PINK,{sh:'rgba(255,255,255,.9)'});title(['*lets stay fit','*together!'],515,122,t,39.95,INK,PINK,{sh:'rgba(255,255,255,.9)'});
  const q=back(sg(t,40.5,40.95));S(()=>{g.translate(W/2,735);g.scale(q,q);const p=1+.03*Math.sin(t*6);g.scale(p,p);g.fillStyle=lin(-250,0,250,0,'#5FA5DB',BLUE);rr(-268,-44,536,88,44);g.fill();txt('@yanaqila.fitdiary',0,3,40,'#fff',{f:'Poppins',b:'middle'})})}}
let grain;function mkGrain(){grain=document.createElement('canvas');grain.width=grain.height=270;const q=grain.getContext('2d'),d=q.createImageData(270,270);for(let i=0;i<d.data.length;i+=4){const v=R(i*.37)*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=8}q.putImageData(d,0,0)}
const CUT=[[0,s1],[4.4,s2],[9.25,s3],[15.2,s4],[20.7,s5],[35.1,s6]];
const tmp=document.createElement('canvas');tmp.width=W;tmp.height=H;
function draw(t){DAY=t>18.2;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;let i=CUT.length-1;while(t<CUT[i][0])i--;CUT[i][1](t);
 // peralihan lembut antara babak
 const F=.28;if(i>0&&i!=3&&i!=4&&i!=5&&t<CUT[i][0]+F){const G=g;g=tmp.getContext('2d');g.setTransform(1,0,0,1,0,0);CUT[i-1][1](t);g=G;g.globalAlpha=1-io(sg(t,CUT[i][0],CUT[i][0]+F));g.drawImage(tmp,0,0);g.globalAlpha=1}
 brand(t,t<18.8);caption(t);if(!grain)mkGrain();for(let y=0;y<H;y+=270)for(let x=0;x<W;x+=270)g.drawImage(grain,x,y)}
window.ready=Promise.all(['600 20px Fredoka','700 20px Fredoka','600 20px Poppins','700 20px Poppins'].map(f=>document.fonts.load(f)));
window.frame=t=>{draw(t);return cv.toDataURL('image/jpeg',.94).slice(23)};
if(!location.hash)ready.then(()=>{const s=performance.now();(function l(){draw(((performance.now()-s)/1000)%DUR);requestAnimationFrame(l)})()});
