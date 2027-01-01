const $=s=>document.querySelector(s),tl=gsap.timeline({paused:true});gsap.defaults({ease:'power3.out'});
const V={on:0,x:0,y:0,s:1,ry:0,rx:0,top:0,side:0,bot:0,rad:0,az:1,ab:0,ax:0,br:1,vb:0};
function put(p,html,css){const d=document.createElement('div');d.className='e '+(css.c||'');d.innerHTML=html;const{c,...r}=css;Object.assign(d.style,r);$(p).append(d);gsap.set(d,{autoAlpha:0});return d}
const IN={pop:{scale:.3,y:60},up:{y:160},l:{x:-500,rotation:-10},r:{x:500,rotation:10},zoom:{scale:1.7},flip:{rotationX:-90,transformPerspective:900}};
function show(p,a,b,f,css,html,rot=0){const d=put(p,html,css);tl.fromTo(d,{...IN[f],autoAlpha:0},{x:0,y:0,scale:1,rotationX:0,rotation:rot,autoAlpha:1,duration:.5,ease:'back.out(1.7)',immediateRender:false},a);tl.to(d,{autoAlpha:0,scale:.85,y:-30,duration:.22,ease:'power2.in'},b-.22);return d}
// big text behind head
const giant=(a,b,h,y,sz,col='#ff7eb6',f='zoom')=>show('#beh',a,b,f,{c:'gi',top:y+'px',fontSize:sz+'px',color:col,textShadow:'0 0 0 #fff',webkitTextStroke:'14px #fff',paintOrder:'stroke fill'},h);
// doodle draw
function dood(p,a,b,x,y,w,h,vb,paths,col='#fff',sw=10){const d=put(p,`<svg width=${w} height=${h} viewBox="${vb}">${paths.map(q=>`<path pathLength=1 stroke="${q[1]||col}" stroke-width=${q[2]||sw} d="${q[0]}"/>`).join('')}</svg>`,{left:x+'px',top:y+'px'});tl.set(d,{autoAlpha:1},a);const P=d.querySelectorAll('path');gsap.set(P,{strokeDasharray:1,strokeDashoffset:1});tl.to(P,{strokeDashoffset:0,duration:.45,stagger:.09,ease:'power1.inOut'},a);tl.to(d,{rotation:3,duration:.01,repeat:Math.max(1,Math.floor((b-a)/.25)),repeatDelay:.24,yoyo:true},a);tl.to(d,{autoAlpha:0,duration:.2},b-.2);return d}
const HEART='M50 88C10 58 4 34 18 20c12-12 27-6 32 8 5-14 20-20 32-8 14 14 8 38-32 68z',STAR='M50 6l12 30 32 3-25 20 8 32-27-18-27 18 8-32L6 39l32-3z',SPARK='M50 4c4 30 14 42 44 46-30 4-40 16-44 46-4-30-14-42-44-46 30-4 40-16 44-46z';
const sparkle=(a,b,l)=>l.forEach(([x,y,s,k,c],i)=>dood('#fr',a+i*.1,b,x,y,s,s,'0 0 100 100',[[k,c]],c,8));
// transitions
function zoomT(t){tl.to(V,{az:1.55,ab:16,duration:.22,ease:'power3.in'},t-.22);tl.set(V,{az:.9},t);tl.fromTo(V,{az:1.4,ab:14},{az:1,ab:0,duration:.42,ease:'power3.out',immediateRender:false},t)}
function glassT(t){for(let i=0;i<5;i++){const d=document.createElement('div');d.className='slat';d.style.left=(i*250-120)+'px';$('#tr').append(d);gsap.set(d,{x:1700,autoAlpha:0});tl.set(d,{autoAlpha:1},t-.42);tl.to(d,{x:0,duration:.38,ease:'power3.inOut'},t-.42+i*.02);tl.to(d,{x:-1700,duration:.42,ease:'power3.inOut'},t+.04+i*.025);tl.set(d,{autoAlpha:0},t+.7)}}
function frame(a,b,o,html){tl.to(V,{...o,on:1,duration:.55,ease:'power3.inOut'},a);tl.to(V,{x:0,y:0,s:1,ry:0,rx:0,top:0,side:0,bot:0,rad:0,duration:.4,ease:'power3.inOut'},b-.4);tl.set(V,{on:0},b);
 const d=put('#frm',html||'',{left:o.side+'px',right:o.side+'px',top:o.top+'px',bottom:o.bot+'px',borderRadius:(o.rad+(o.bw||16))+'px',border:(o.bw||16)+'px solid '+(o.bc||'#fff'),margin:-(o.bw||16)+'px',boxShadow:'0 30px 90px #4a274055'});tl.to(d,{autoAlpha:1,duration:.15},a+.38);tl.to(d,{autoAlpha:0,duration:.12},b-.42)}
const DISC='<span style="font-size:30px;font-weight:600">*Hasil setiap orang berbeza</span>';
const pill=(h,bg='#ff7eb6',sz=46)=>`<div style="background:${bg};color:#fff;font-size:${sz}px;font-weight:800;padding:14px 38px;border-radius:60px;border:6px solid #fff;box-shadow:0 14px 34px #2a102450;white-space:nowrap">${h}</div>`;
const TOP=(a,b,h,y=130,f='pop',rot=0)=>show('#fr',a,b,f,{left:0,width:'1080px',top:y+'px',display:'flex',justifyContent:'center'},h,rot);
const LOW=(a,b,h,f='up',y=1225)=>show('#fr',a,b,f,{left:0,width:'1080px',top:y+'px',display:'flex',justifyContent:'center',gap:'22px'},h);

// ===== 0 COVER STORY
Object.assign(V,{on:1,s:.9,top:20,side:20,bot:20,rad:30});tl.set(V,{on:1,s:.9,top:20,side:20,bot:20,rad:30},0);
{const d=put('#beh','FITDIARY',{c:'gi',top:'95px',fontSize:'212px',color:'#ff7eb6',webkitTextStroke:'16px #fff',paintOrder:'stroke fill',letterSpacing:'-.06em'});tl.set(d,{autoAlpha:1},0);tl.set(d,{autoAlpha:0},2.8)}
var cv=(h,css)=>{const d=put('#fr',h,css);tl.set(d,{autoAlpha:1},0);tl.set(d,{autoAlpha:0},2.8);return d};
cv('ISU DISEMBER 2026 &nbsp;•&nbsp; COVER STORY',{left:0,width:'1080px',textAlign:'center',top:'140px',fontSize:'28px',color:'#fff',letterSpacing:'.12em',textShadow:'0 2px 8px #0008'});
cv(`<div style="transform:rotate(-4deg)">${pill('TERLEPAS SEHARI?','#ff7eb6',54)}</div>`,{left:'88px',top:'1255px'});
show('#fr',1.8,2.8,'r',{right:'88px',top:'1375px'},pill('this is for YOU 🤍','#6bbdf2',46),3);
cv('<div style="background:#fff;padding:14px 18px;border-radius:10px;font-size:20px"><div style="width:150px;height:60px;background:repeating-linear-gradient(90deg,#34132b 0 4px,#fff 4px 7px,#34132b 7px 9px,#fff 9px 14px)"></div>fitdiary 12/26</div>',{right:'96px',top:'1640px'});
tl.set(V,{on:0,s:1,top:0,side:0,bot:0,rad:0},2.8);zoomT(2.8);
// ===== 1
giant(5.45,7.8,'DIS 2026',140,215,'#ff7eb6','up');
const ph=show('#fr',9.0,11.7,'none',{left:'270px',top:'330px',width:'540px',height:'980px',background:'#24101e',borderRadius:'78px',padding:'22px',boxShadow:'0 50px 120px #1008,inset 0 0 0 5px #ffb8d8'},`<div style="height:100%;border-radius:58px;overflow:hidden;background:#05090d;color:#fff;position:relative"><div style="position:absolute;left:170px;top:16px;width:156px;height:36px;border-radius:20px;background:#000"></div><div style="padding:92px 34px 20px;font-size:38px">Report card 💌<div style="font-size:25px;font-weight:600;color:#ffb8d8">Disember 2026</div></div><div style="width:496px;height:390px;background:url(a/report.jpg) 0 0/700px"></div><div style="margin:26px;background:#ffffff18;border-radius:26px;padding:24px;font-size:28px">Hari scan<br><b style="font-size:62px;color:#ff9f43">16</b>/21</div><div style="text-align:center">${DISC}</div></div>`);
tl.fromTo(ph,{rotationY:-75,rotationZ:12,x:700,transformPerspective:1600},{rotationY:-14,rotationZ:3,x:0,duration:.75,ease:'power3.out',immediateRender:false},9.0);tl.to(ph,{rotationY:14,rotationZ:-2,duration:2,ease:'sine.inOut'},9.75);
tl.to(V,{vb:12,br:.6,duration:.35},9.0);tl.to(V,{vb:0,br:1,duration:.3},11.5);
const odo=giant(11.85,14.3,'<span id=n1>0.0</span><span style="font-size:140px">kg</span>',100,340);const N={a:0};tl.to(N,{a:0.0,duration:.55,ease:'power2.out',onUpdate(){$('#n1').textContent=N.a.toFixed(1)}},11.9);
show('#fr',12.2,14.3,'up',{right:'60px',top:'1400px',color:'#fff',background:'#34132baa',padding:'10px 24px',borderRadius:'30px'},DISC);
sparkle(13.4,16.2,[[90,420,150,SPARK,'#fff'],[860,330,170,HEART,'#ff9fcb'],[60,800,120,STAR,'#9ed8ff'],[910,760,110,SPARK,'#ffe08a']]);
TOP(16.0,17.7,pill('sangat happy 🥹','#ff7eb6',58),150);
giant(18.5,20.1,'cabaran',150,230,'#6bbdf2','pop');
['🍰','🍗','🍜'].forEach((x,i)=>show('#fr',19.25+i*.12,20.7,'pop',{c:'card',left:[50,440,830][i]+'px',top:[1270,1300,1270][i]+'px',width:'190px',height:'190px',fontSize:'120px',display:'flex',alignItems:'center',justifyContent:'center'},x,[-8,3,9][i]));
giant(23.5,24.75,'WOW!',100,300);sparkle(23.6,24.8,[[60,560,140,SPARK,'#fff'],[890,620,140,STAR,'#9ed8ff']]);
// ===== 2
glassT(24.83);
giant(25.15,26.5,'PERFECT',170,235,'#6bbdf2','pop');dood('#fr',25.5,26.5,90,190,900,200,'0 0 900 200',[['M10 120C200 40 300 190 450 90S760 60 890 120','#ff4f9a',20],['M30 160C240 100 480 190 870 70','#ff4f9a',16]]);
const tln=TOP(26.6,34.6,`<div class=glass style="width:900px;height:210px;position:relative"><div style="position:absolute;left:120px;right:120px;top:78px;height:12px;border-radius:9px;background:#fff"><div id=tbar style="height:12px;width:0;border-radius:9px;background:linear-gradient(90deg,#ff7eb6,#6bbdf2)"></div></div>${['OKT','NOV','DIS'].map((m,i)=>`<div class=nd style="position:absolute;left:${87+i*330}px;top:51px;width:66px;height:66px;border-radius:50%;background:#ff7eb6;border:8px solid #fff;color:#fff;font-size:30px;display:grid;place-items:center">✓</div><div style="position:absolute;left:${40+i*330}px;width:160px;text-align:center;top:130px;font-size:40px;font-weight:800">${m}</div>`).join('')}</div>`,120);
gsap.set('.nd',{scale:.35});const nd=document.querySelectorAll('.nd');[29.8,32.4,33].forEach((t,i)=>{tl.to(nd[i],{scale:1.15,duration:.4,ease:'back.out(3)'},t);if(i)tl.to('#tbar',{width:i*50+'%',duration:.5},t-.1)});
giant(36.0,38.9,'<span style="font-size:190px">±</span>0<span style="font-size:150px">kg</span>',90,350);
show('#fr',36.3,38.9,'up',{right:'60px',top:'1400px',color:'#fff',background:'#34132baa',padding:'10px 24px',borderRadius:'30px'},'<span style="font-size:30px">Hujung Okt → Dis</span>');
TOP(39.9,42.5,'<div class=hand style="background:#fff3b8;font-size:74px;padding:22px 50px;box-shadow:0 20px 40px #2a102450">hasil setiap orang berbeza 🤍</div>',150,'pop',-3);
sparkle(42.5,43.7,[[120,300,170,HEART,'#ff9fcb'],[830,380,130,HEART,'#9ed8ff']]);
// ===== 3 FRAME BREAK
frame(43.83,51.77,{s:.96,y:20,top:430,side:95,bot:270,rad:64,ry:-5},'');
show('#bgl',44.6,47.9,'pop',{left:0,width:'1080px',textAlign:'center',top:'130px',fontSize:'150px',fontWeight:800,color:'#fff',webkitTextStroke:'12px #ff7eb6',paintOrder:'stroke fill'},'dulu...');
show('#bgl',48.2,49.9,'zoom',{left:0,width:'1080px',textAlign:'center',top:'110px',fontSize:'168px',fontWeight:800,color:'#ff4f9a',webkitTextStroke:'14px #fff',paintOrder:'stroke fill',whiteSpace:'nowrap'},'GAME OVER');
dood('#fr',50.1,51.6,60,150,260,260,'0 0 100 100',[['M82 50a32 32 0 1 1-10-23','#ff4f9a',9],['M74 8l0 22-22 0','#ff4f9a',9]]);
show('#bgl',50.1,51.6,'r',{left:'350px',top:'190px',fontSize:'130px',fontWeight:800,color:'#6bbdf2',webkitTextStroke:'12px #fff',paintOrder:'stroke fill'},'restart?');
// ===== 4 UI WORLD
glassT(51.77);
frame(51.8,67.43,{s:.8,y:150,top:400,side:120,bot:300,rad:46,ry:7,rx:2,bw:14},'');
const win=show('#fr',52.2,67,'none',{left:'60px',top:'130px',width:'960px'},'<div class=card style="display:flex;align-items:center;gap:18px;padding:20px 34px;font-size:36px;border-radius:30px"><i style="width:26px;height:26px;border-radius:50%;background:#ff7eb6"></i><i style="width:26px;height:26px;border-radius:50%;background:#ffe08a"></i><i style="width:26px;height:26px;border-radius:50%;background:#8fd3ff"></i>&nbsp;my fitdiary — Disember 🤍</div>');
show('#fr',52.9,55,'l',{c:'card',left:'90px',top:'300px',padding:'26px 40px',fontSize:'54px'},'💌 Report card<br><span style="font-size:28px;font-weight:600;color:#a06a8c">dah sampai!</span>',-4);
const dots=show('#fr',55.0,58.4,'pop',{c:'card',left:'110px',top:'262px',width:'860px',padding:'30px 40px'},`<div style="display:flex;justify-content:space-between;align-items:center"><div style="display:grid;grid-template-columns:repeat(7,62px);gap:12px">${Array.from({length:21},(_,i)=>`<i class=dt style="width:62px;height:62px;border-radius:20px;background:#f1dfe9;display:block"></i>`).join('')}</div><div style="text-align:center;font-size:130px;font-weight:800;line-height:1;color:#ff7eb6"><span id=n2>0</span><div style="font-size:44px;color:#4a2740">/21 hari</div></div></div>`);
const M={a:0};tl.to(M,{a:16,duration:.9,ease:'power1.inOut',onUpdate(){$('#n2').textContent=Math.round(M.a)}},56.5);tl.to([...document.querySelectorAll('.dt')].slice(0,16),{background:'#ff7eb6',duration:.1,stagger:.055},56.5);
[1,2,3].forEach((k,i)=>show('#fr',58.4+i*.22,61.5,'pop',{left:[40,385,730][i]+'px',top:[262,280,262][i]+'px',width:'310px',height:'340px',border:'14px solid #fff',borderBottomWidth:'52px',borderRadius:'12px',background:`url(a/food${k}.jpg) center/cover`,boxShadow:'0 20px 44px #2a102460'},'',[-7,2,8][i]));
TOP(60.0,61.5,pill('📤 submit ✓','#6bbdf2',46),1690);
show('#fr',62.2,64.1,'pop',{left:'330px',top:'330px'},pill('proud of me 🥹','#ff7eb6',58),5);
show('#fr',65.0,67.3,'up',{c:'card',left:'110px',top:'290px',width:'860px',padding:'28px 44px',fontSize:'52px',lineHeight:1.55},'Ikut meal plan<br><span style="font-weight:600;font-size:38px">✅ kebanyakan hari &nbsp; 🤍 bukan semua</span>');
// ===== 5
zoomT(67.43);
giant(69.3,71.05,'3 TIPS',100,270);
giant(71.2,73.2,'<span style="font-size:84px;color:#6bbdf2;letter-spacing:0">TIP 1</span><br>PROTEIN',75,205);
[['☀️','Breakfast',74.2,'60px',-5],['🌙','Dinner',75.1,'700px',5]].forEach(([e,n,t,x,r])=>show('#fr',t,77.4,'up',{c:'card',left:x,top:'1280px',width:'320px',textAlign:'center',padding:'10px',fontSize:'40px'},`<div style="font-size:96px;line-height:1.2">${e}</div>${n}`,r));
show('#fr',77.7,80,'pop',{c:'card',left:'340px',top:'1285px',width:'400px',textAlign:'center',padding:'8px',fontSize:'40px'},'<div style="font-size:104px;line-height:1.2">🥤</div>protein shake',-3);
giant(79.2,81.2,'on the go',170,200,'#6bbdf2','l');
LOW(81.6,86.4,`<div class=card style="padding:26px 40px;font-size:40px">🌅 pagi-pagi</div><div class=card style="padding:26px 40px;font-size:40px">💼 balik kerja</div>`,'up',1350);
// ORBIT hero
const ORB=[['a/food1.jpg','Telur'],['🍗','Ayam'],['a/food2.jpg','Ikan + tempe'],['🐟','Ikan'],['a/food3.jpg','Tuna + telur'],['🥚','Telur']].map(([s,n],i)=>{const mk=p=>{const d=document.createElement('div');d.className='e orb';if(s.endsWith('jpg'))d.style.backgroundImage=`url(${s})`;else d.innerHTML=s;d.innerHTML+=`<b>${n}</b>`;$(p).append(d);return d};return[mk('#beh'),mk('#fr')]});
function orbit(t){const a=86.9,b=93.9,k=Math.max(0,Math.min(1,(t-a)/.7,(b-t)/.45)),e=k*k*(3-2*k);ORB.forEach((p,i)=>{const th=(t-a)*1.15+i*Math.PI/3,z=Math.sin(th),x=540+Math.cos(th)*420*(2-e)-105,y=850+z*465-131,s=(.82+.25*z)*e;p.forEach((d,j)=>{d.style.visibility=k>0&&(j?z>0:z<=0)?'visible':'hidden';d.style.transform=`translate(${x}px,${y}px) scale(${s}) rotate(${Math.cos(th)*9}deg)`;d.style.zIndex=Math.round(z*10)+10;d.style.filter=z<0?`brightness(${1+z*.2})`:''})})}
TOP(95.0,98.4,`<div class=glass style="padding:22px 30px;display:flex;gap:14px">${['I','S','R','K','J','S','A'].map((d,i)=>`<div class="${i>4?'wk':'wd'}" style="width:106px;height:126px;border-radius:26px;background:${i>4?'#ff7eb6':'#fff'};color:${i>4?'#fff':'#c9a8bb'};font-size:54px;font-weight:800;display:grid;place-items:center">${d}</div>`).join('')}</div>`,130);
tl.to('.wk',{y:-22,scale:1.15,duration:.4,stagger:.1,ease:'back.out(3)'},97.3);
show('#fr',95.6,98.4,'up',{left:0,width:'1080px',textAlign:'center',top:'1370px'},'<div style="display:flex;justify-content:center">'+pill('🛒 beli bahan awal','#6bbdf2',48)+'</div>');
const ck=(t,b,y,h)=>LOW(t,b,`<div class=card style="padding:20px 42px;font-size:44px">${h}</div>`,'up',y);
TOP(99.1,102,pill('lunch prep 🍱','#ff7eb6',56),150);
ck(101.9,103.85,1350,'🌙 malam sebelum esok');ck(103.9,105.85,1350,'🌅 atau pagi-pagi');ck(105.9,107.7,1350,'🍳 masak simple je');
// ===== 6 DOODLE
glassT(107.9);
giant(108.1,109.75,'<span style="font-size:84px;color:#ff7eb6;letter-spacing:0">TIP 2</span><br>SIMPLE',75,215,'#6bbdf2');
dood('#fr',109.9,112,50,120,330,260,'0 0 330 260',[['M30 120C20 40 120 10 180 40S290 90 250 160 120 220 70 190 34 150 30 120z','#fff',10],['M110 120a36 32 0 1 0 72 0a36 32 0 1 0-72 0','#ffd75e',12],['M258 150L325 190','#ff9fcb',16]]);
show('#fr',110,112,'pop',{c:'hand',left:'600px',top:'170px',fontSize:'92px',color:'#fff',webkitTextStroke:'10px #34132b',paintOrder:'stroke fill'},'telur dadar<br>pun jadi!',5);
giant(112.0,113.4,'fancy',150,290,'#ff9fcb','pop');dood('#fr',112.3,113.4,230,150,620,280,'0 0 620 280',[['M20 20L600 260','#ff4f9a',22],['M600 20L20 260','#ff4f9a',22]]);
LOW(114.9,119,`<div class=card style="padding:18px 34px;font-size:40px;display:flex;align-items:center;gap:14px"><span style="font-size:90px">🍳</span>dadar</div><div style="font-size:110px;color:#fff;font-weight:800">+</div><div class=card style="padding:18px 34px;font-size:40px;display:flex;align-items:center;gap:14px"><span style="font-size:90px">🥕</span>carrot</div>`,'pop',1330);
sparkle(118.2,119.3,[[90,330,150,STAR,'#ffe08a'],[850,400,140,SPARK,'#fff']]);
TOP(120.7,122.2,pill('🛍️ beli lunch kat luar','#6bbdf2',52),150);
// ===== 7
zoomT(122.37);
TOP(122.9,124.4,pill('🛍️ tips beli lunch','#ff7eb6',54),150);
const gl=(t,y,ic,h,bg,b=134.3)=>show('#fr',t,b,'pop',{c:'glass',left:y+'px',top:'1320px',width:'316px',padding:'14px 12px',fontSize:h.length>9?'29px':'40px',display:'flex',alignItems:'center',gap:'14px'},`<span style="width:70px;height:70px;border-radius:50%;background:${bg};color:#fff;display:grid;place-items:center;font-size:42px">${ic}</span>${h}`);
gl(124.5,40,'✕','Kuah','#ff4f9a');gl(128.0,382,'✓','Double protein','#6bbdf2');gl(133.5,724,'✓','Sayur','#6bbdf2');
giant(128.1,130.4,'<span style="color:#6bbdf2">2x</span>',110,400);
// ===== 8 PHONE
frame(134.53,150.2,{s:.8,y:170,top:390,side:110,bot:200,rad:90,ry:-8,rx:1,bw:26,bc:'#34132b'},'<div style="position:absolute;left:50%;top:22px;width:210px;height:44px;margin-left:-105px;border-radius:30px;background:#34132b"></div>');
show('#bgl',134.8,137.9,'zoom',{left:0,width:'1080px',textAlign:'center',top:'95px',fontSize:'170px',lineHeight:.95,fontWeight:800,color:'#ff7eb6',webkitTextStroke:'14px #fff',paintOrder:'stroke fill'},'<span style="font-size:96px;color:#6bbdf2">TIP 3</span><br>REKOD');
[1,2,3].forEach((k,i)=>show('#fr',136.0+i*.4,138.3,'r',{c:'card',left:40+i*340+'px',top:'410px',width:'320px',padding:'12px',display:'flex',alignItems:'center',gap:'14px',fontSize:'28px',borderRadius:'30px'},`<div style="width:94px;height:94px;border-radius:22px;background:url(a/food${k}.jpg) center/cover"></div>${['Telur dadar','Ikan + sayur','Tuna + telur'][i]}<span style="margin-left:auto;margin-right:14px;color:#ff7eb6">✓</span>`));
show('#bgl',138.6,140.9,'pop',{left:0,width:'1080px',textAlign:'center',top:'240px',fontSize:'165px',fontWeight:800,color:'#6bbdf2',webkitTextStroke:'12px #fff',paintOrder:'stroke fill',whiteSpace:'nowrap'},'hukum diri');
dood('#fr',139.1,140.9,100,290,880,170,'0 0 880 170',[['M10 110C220 20 420 170 870 60','#ff4f9a',20]]);
const pt=show('#fr',141.8,149.8,'up',{c:'card',left:'110px',top:'215px',width:'860px',height:'380px',padding:'26px 40px',fontSize:'38px'},`Contoh pattern 👀<svg width=780 height=270 viewBox="0 0 780 270" style="position:absolute;left:40px;top:85px"><path id=pl pathLength=1 stroke="#6bbdf2" stroke-width=12 d="M40 150C90 110 110 100 156 100S230 60 272 60 350 170 388 170 460 110 504 100 580 50 620 50 690 40 736 40"/>${[[40,150],[156,100],[272,60],[388,170],[504,100],[620,50],[736,40]].map(([x,y],i)=>`<circle class="pd" cx=${x} cy=${y} r=17 fill="${i==3?'#ff4f9a':'#6bbdf2'}" stroke="#fff" stroke-width=7 /><text x=${x} y=245 text-anchor=middle font-size=30 fill="#a06a8c">${'ISRKJSA'[i]}</text>`).join('')}</svg>`);
gsap.set('#pl',{strokeDasharray:1,strokeDashoffset:1});gsap.set('.pd',{scale:0,transformOrigin:'50% 50%'});tl.to('#pl',{strokeDashoffset:0,duration:1.2,ease:'none'},142.1);tl.to('.pd',{scale:1,duration:.3,stagger:.17,ease:'back.out(3)'},142.1);
show('#fr',143.1,145.4,'pop',{left:'590px',top:'165px'},pill('cheat day 🍰','#ff4f9a',42),4);show('#fr',145.5,149.8,'pop',{left:'620px',top:'165px'},pill('eat clean 🥗','#6bbdf2',42),-4);
// ===== 9
zoomT(150.2);
giant(152.2,154.1,'NEXT MEAL',140,185);dood('#fr',152.8,154.1,700,1290,300,170,'0 0 300 170',[['M10 90C90 30 190 40 280 90','#ff9fcb',18],['M225 40L284 92 215 140','#ff9fcb',18]]);
// ===== 10 BONUS
glassT(154.17);
TOP(154.4,156.3,pill('🎁 BONUS: join coaching','#ff7eb6',54),150);
giant(156.45,158.0,'SUPPORT<br>SYSTEM',65,165,'#6bbdf2');
show('#fr',157.9,161.3,'l',{c:'card',left:'70px',top:'1320px',width:'760px',padding:'28px 38px',fontSize:'40px',borderRadius:'20px'},'📄 Meta-analysis 2016<br><span style="font-size:29px;font-weight:600;color:#a06a8c">Lemstra et al. · 27 kajian program turun berat</span>',-3);
const g29=giant(161.55,165.0,'<span id=n3>0</span>%',90,350);const Q={a:0};tl.to(Q,{a:29,duration:.5,onUpdate(){$('#n3').textContent=Math.round(Q.a)}},161.6);
show('#fr',162.1,165.0,'up',{left:'90px',width:'900px',textAlign:'center',top:'1370px',background:'#34132bcc',color:'#fff',padding:'16px 26px',borderRadius:'30px',fontSize:'31px',fontWeight:600},'kadar kekal ikut program lebih tinggi<br>bila ada social support <span style="opacity:.75">(Lemstra 2016)</span>');
LOW(165.1,166.5,'<div class=card style="padding:20px 50px;font-size:42px;text-align:center"><div style="font-size:84px;line-height:1.15">🧍‍♀️</div>seorang-seorang</div>','pop',1290);
TOP(167.3,169.2,pill('I ada coach 🤝','#6bbdf2',58),150);sparkle(167.5,169.5,[[70,480,150,HEART,'#ff9fcb'],[880,520,130,HEART,'#9ed8ff']]);
show('#fr',169.5,171.4,'pop',{c:'hand',left:0,width:'1080px',textAlign:'center',top:'110px',fontSize:'150px',color:'#ff9fcb',webkitTextStroke:'16px #fff',paintOrder:'stroke fill'},"don't give up!",-4);
// ===== 11 CTA
zoomT(171.47);
giant(172.3,173.9,'MENU',100,290,'#6bbdf2');
show('#fr',173.3,175.5,'up',{c:'card',left:'80px',top:'1350px',width:'920px',padding:'24px 34px',fontSize:'46px',display:'flex',alignItems:'center',borderRadius:'70px',gap:'20px'},'<span style="font-size:58px">💬</span><span id=ty style="color:#ff4f9a"></span><span style="margin-left:auto;background:#ff7eb6;color:#fff;border-radius:40px;padding:10px 32px;font-size:36px">Hantar</span>');
const K={a:0};tl.to(K,{a:4,duration:.7,ease:'none',onUpdate(){$('#ty').textContent='MENU'.slice(0,Math.round(K.a))+'|'}},173.7);
[['➕','follow',176.05],['❤️','like',176.6],['↗️','share',177.1]].forEach(([e,n,t],i)=>show('#fr',t,179.25,'pop',{c:'card',left:[70,405,740][i]+'px',top:'1290px',width:'270px',textAlign:'center',padding:'10px 0',fontSize:'40px'},`<div style="font-size:84px;line-height:1.25">${e}</div>${n}`,[-4,0,4][i]));
show('#beh',177.6,179.3,'pop',{left:0,width:'1080px',textAlign:'center',top:'130px',fontFamily:'S',fontSize:'118px',lineHeight:1.25,color:'#ff7eb6',webkitTextStroke:'16px #fff',paintOrder:'stroke fill'},"let's stay fit<br>together!");

// ===== per frame
let E,CP,lastP=-1;
const ready=(async()=>{E=await(await fetch('edl.json')).json();CP=await(await fetch('caps.json')).json();await Promise.all(['800 20px P','700 20px P','600 20px P','700 20px C','20px S'].map(f=>document.fonts.load(f,'aA')));const u=new Set([...document.body.innerHTML.matchAll(/a\/\w+\.jpg/g)].map(m=>m[0]));await Promise.all([...u].map(s=>{const i=new Image;i.src=s;return i.decode()}));
 // zoom state per seg: toggles at each content cut; small cuts stay
 let z=0,n=0;E.segs.forEach((s,i)=>{const p=E.segs[i-1];if(p&&p.c==s.c){const gap=s.f0-(p.f0+p.n);if(s.o-n>70||gap>20){z^=1;n=s.o}}else{z=0;n=s.o}s.z=z;s.zo=n})})();
const ld=(el,s)=>{el.src=s;return el.decode().catch(()=>{})};
window.seek=async f=>{await ready;const t=Math.max(f/30,.004),id=String(f).padStart(5,'0');tl.seek(t,false);orbit(t);
 await Promise.all([ld($('#v'),`f/${id}.jpg`),ld($('#m'),`m/${id}.webp`)]);
 const s=E.segs.findLast(s=>s.o<=f),z=(s.z?1.055:1)+Math.min(.018,(f-s.zo)/30*.005);$('#v').style.transform=$('#m').style.transform=`scale(${z})`;
 $('#v').style.filter=`blur(${V.vb}px) brightness(${V.br})`;$('#m').style.filter=V.br<1?`blur(${V.vb}px) brightness(${V.br})`:'';
 $('#bg').style.display=V.on?'block':'none';$('#bgrid').style.transform=`translate(${-(t*18)%90}px,${-(t*12)%90}px)`;
 $('#vw').style.clipPath=`inset(${V.top}px ${V.side}px ${V.bot}px ${V.side}px round ${V.rad}px)`;$('#mw').style.clipPath=`inset(0px ${V.side}px ${V.bot}px ${V.side}px round 0 0 ${V.rad}px ${V.rad}px)`;
 $('#scrim').style.clipPath=`inset(0px ${V.side}px ${Math.max(0,V.bot)}px ${V.side}px round 0 0 ${V.rad}px ${V.rad}px)`;
 const sw=V.on&&V.top>100?Math.sin(t*.9):0;$('#stage').style.transform=`perspective(1800px) translate(${V.x}px,${V.y+sw*6}px) rotateY(${V.ry*(1+sw*.35)}deg) rotateX(${V.rx}deg) scale(${V.s})`;
 $('#all').style.transform=V.az!=1?`scale(${V.az})`:'';$('#all').style.filter=V.ab>.1?`blur(${V.ab}px)`:'';
 // captions
 const p=CP.findIndex(p=>t>=p.s-.02&&t<p.e-.02),c=$('#cap');
 if(p!=lastP){c.innerHTML=p<0?'':CP[p].w.map(w=>`<span>${w.t}</span>`).join('');lastP=p;c.style.transform='';if(p>=0){const W=[...c.children];CP[p].w.forEach((w,i)=>{if(w.k){W[i].style.fontSize='84px';W[i].style.margin='0 18px'}});const w=W.reduce((a,e)=>a+e.offsetWidth+(e.style.margin?56:20),0);CP[p].f=Math.min(1,940/w)}}
 if(p>=0){const q=CP[p],a=p==0?1:Math.min(1,(t-q.s+.05)/.16);c.style.transform=`translateY(${(1-a)*26}px) scale(${q.f*(.92+.08*a)})`;c.style.opacity=a;
  q.w.forEach((w,i)=>{const el=c.children[i],nx=q.w[i+1],on=t>=w.s-.03&&(!nx||t<nx.s-.03),d=t-w.s+.03;let sc=1,y=0;if(d>=0&&d<.3){const k=Math.sin(d/.3*Math.PI);sc=1+k*(w.k?.12:.06);y=-k*(w.k?16:7)}el.style.transform=`translateY(${y}px) scale(${sc})`;el.style.color=w.k?(d>=0?'#9ed8ff':'#fff'):on?'#ff8dc0':'#fff'})}
};
