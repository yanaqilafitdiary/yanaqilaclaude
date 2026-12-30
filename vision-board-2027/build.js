// Guna: node build.js <node_modules yang ada @fontsource>   (hasil 2160x3840)
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const NM=process.argv[2],D=__dirname;fs.mkdirSync(D+'/hasil',{recursive:true});
// matlamat sebenar dalam matlamat.json (tidak di-commit); contoh dalam matlamat.contoh.json
const T=JSON.parse(fs.readFileSync(fs.existsSync(D+'/matlamat.json')?D+'/matlamat.json':D+'/matlamat.contoh.json'));
const font=(f,p,w=400,s='normal')=>`@font-face{font-family:'${f}';font-weight:${w};font-style:${s};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(NM,'@fontsource',p,'files',`${p}-latin-${w}-${s}.woff2`)).toString('base64')})}`;
const fonts=[font('Abril','abril-fatface'),font('Bowlby','bowlby-one'),font('Elite','special-elite'),font('Playfair','playfair-display',700,'italic'),font('Playfair','playfair-display',500),font('Gaegu','gaegu',700),font('Chewy','chewy'),font('Vibes','great-vibes'),font('Mont','montserrat',700)].join('');
const C={pink:'#f9b9cf',hot:'#e5709b',blush:'#fde6ee',blue:'#b9dcf3',deep:'#4f8fbd',cream:'#fffaf1',ink:'#3b2c35',lilac:'#e6daf3'};
let seed=11;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
const box=(x,y,w,h,r,z,s,inner='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;${h?`height:${h}px;`:''}transform:rotate(${r}deg);z-index:${z};${s}">${inner}</div>`;
const src=n=>{for(const [e,m] of [['png','png'],['jpg','jpeg']]){const f=`${D}/gambar/${n}.${e}`;if(fs.existsSync(f))return `data:image/${m};base64,${fs.readFileSync(f).toString('base64')}`}return null};
const pic=(n,pos='50% 50%')=>{const s=src(n);return s?`<img src="${s}" style="width:100%;height:100%;object-fit:cover;object-position:${pos};display:block">`:`<div style="width:100%;height:100%;background:${C.blue};display:grid;place-items:center;font:700 26px Gaegu">${n}</div>`};
const SH='box-shadow:0 6px 14px #3b2c3540;';
const photo=(n,x,y,w,h,r=0,z=1,pos)=>box(x,y,w,h,r,z,SH+'overflow:hidden;',pic(n,pos));
const tape=(x,y,r,c='#efe3cd',w=110,z=20)=>box(x,y,w,32,r,z,`background:${c};opacity:.88;clip-path:polygon(0 0,4% 25%,0 50%,4% 75%,0 100%,100% 100%,96% 75%,100% 50%,96% 25%,100% 0);`);
const pola=(n,cap,x,y,w,h,r,z=5,pos)=>box(x,y,w,h,r,z,SH+'background:#fffdf9;padding:12px 12px 0;box-sizing:border-box;',`<div style="height:${h-66}px;overflow:hidden">${pic(n,pos)}</div><div style="font:italic 700 24px/54px Playfair;text-align:center;color:${C.ink};white-space:nowrap">${cap}</div>`)+tape(x+w/2-55,y-14,r-3);
// sticker cutout (png lutsinar sudah ada border putih)
const cut=(n,x,y,w,r=0,z=10)=>{const s=src(n);return box(x,y,w,0,r,z,'filter:drop-shadow(0 6px 7px #3b2c3555);',s?`<img src="${s}" style="width:100%;display:block">`:`<div style="height:${w}px;border-radius:50%;background:${C.lilac};border:8px solid #fff;display:grid;place-items:center;font:700 26px Gaegu">${n}</div>`)};
const txt=(t,x,y,w,r,z,s)=>box(x,y,w,0,r,z,s,t);
const ring=[9,5].flatMap(q=>Array.from({length:32},(_,i)=>`${(q*Math.cos(i*Math.PI/16)).toFixed(1)}px ${(q*Math.sin(i*Math.PI/16)).toFixed(1)}px 0 #fff`)).join(',');
const stick=(t,x,y,r,z,s,o=C.ink)=>box(x,y,0,0,r,z,'',`<span style="position:absolute;white-space:nowrap;${s};text-shadow:${ring};filter:drop-shadow(0 4px 5px #3b2c3555);color:${o}">${t}</span>`);
const card=(t,x,y,w,h,r,z,s)=>box(x,y,w,h,r,z,SH+'display:grid;place-items:center;text-align:center;box-sizing:border-box;padding:14px;'+s,`<div>${t}</div>`);
const svg=(x,y,s,r,c,z=22)=>box(x,y,s,s,r,z,'',`<svg viewBox="0 0 100 100" width="${s}" height="${s}" style="overflow:visible;filter:drop-shadow(0 4px 4px #3b2c3540)">${c}</svg>`);
const bow=(x,y,s,r,c=C.hot,z)=>svg(x,y,s,r,`<g fill="${c}" stroke="#fff" stroke-width="4" stroke-linejoin="round"><path d="M46 50 30 92 42 86 50 94 54 52ZM54 50 72 90 60 86 52 94 48 52Z"/><path d="M50 45C30 18 6 18 6 34 6 62 28 62 50 50ZM50 45C70 18 94 18 94 34 94 62 72 62 50 50Z"/><rect x="42" y="36" width="16" height="20" rx="6"/></g>`,z);
const heart=(x,y,s,r,id,z)=>svg(x,y,s,r,`<defs><pattern id="${id}" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#fff"/><path d="M0 0h7v14H0zM0 0h14v7H0z" fill="${C.hot}" opacity=".45"/></pattern></defs><path fill="url(#${id})" stroke="#fff" stroke-width="7" paint-order="stroke" d="M50 88C10 58 6 38 12 26 20 10 42 12 50 30 58 12 80 10 88 26 94 38 90 58 50 88Z"/>`,z);
const spark=(x,y,s,c=C.ink)=>svg(x,y,s,0,`<path fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round" d="M50 4Q54 46 92 50 54 54 50 96 46 54 8 50 46 46 50 4Z"/>`);
const tiles=[...'2027'].map((c,i)=>box(318+i*113,742+[0,-8,4,-3][i],106,146,[-2,1.5,-1,2][i],16,SH+`background:${[C.ink,C.hot,C.ink,C.deep][i]};color:#fff;font:150px/138px Abril;text-align:center;`,c)).join('');
const row=(a,b)=>`<div style="display:flex;justify-content:space-between"><span>${a}</span><span>${b}</span></div>`;
const H=[
 // bahagian
 photo('tempat1',0,0,470,400,0,1), photo('tempat2',640,0,440,430,0,1), 
 photo('sayap',440,0,230,250,0,2),
 pola('pola1',T.pola1,24,300,240,300,-4,6), pola('pola2',T.pola2,806,322,250,300,4,6),
 pola('pola3',T.pola3,262,378,214,268,3,7),
 stick(T.tempat1,46,34,-3,12,'font:92px/1 Abril',C.ink), stick(T.tempat2,704,40,2,12,'font:80px/1 Abril',C.hot),
 box(496,176,150,210,-8,13,SH+`border:7px solid #fff;border-radius:16px;background:${C.hot};color:#ffe9b8;text-align:center;box-sizing:border-box;`,`<div style="font:700 20px Mont;letter-spacing:2px;margin-top:22px">PASSPORT</div><svg viewBox="0 0 24 24" width="84" style="margin-top:14px;transform:rotate(45deg)"><path fill="#ffe9b8" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.500-1 3.500 1v-1.500L13 19v-5.500z"/></svg>`),
 card('i am<br>manifesting<br>my dream life',500,430,286,222,-1,5,`background:${C.blush};font:500 43px/1.12 Playfair;color:${C.ink};`),
 heart(700,614,84,10,'g1'), 
 // bahagian
 photo('dumbbell',0,628,306,300,0,3), photo('strawberi',0,928,240,270,0,3,'100% 50%'),
 stick(T.badan,18,846,-3,14,'font:42px/1 Bowlby',C.hot),
 tiles,
 txt('new achievement unlocked',300,684,480,0,16,`font:58px/1 Vibes;text-align:center;color:${C.ink};white-space:nowrap;`),
 card('healthiest<br>version of me',222,922,214,116,-3,15,`background:${C.blue};font:italic 700 29px/1.15 Playfair;color:${C.ink};`),
 cut('buah',214,1000,304,0,11), cut('botol',508,912,104,7,12),
 stick('Discipline.',22,1172,-3,15,'font:42px/1 Bowlby',C.deep),
 // bahagian
 photo('duit',796,646,284,330,0,3), stick(T.jumlah,818,676,-3,14,'font:44px/1 Bowlby',C.deep),
 card(`<div style="font:700 21px Mont;letter-spacing:2px">SAVINGS GOAL</div><div style="font:54px/1.15 Abril">${T.jumlahKad}</div><div style="height:20px;border-radius:20px;background:#fff;margin:8px 0"><div style="width:12%;height:100%;border-radius:20px;background:${C.hot}"></div></div><div style="font:700 25px/1 Gaegu">sikit-sikit, lama-lama jadi bukit</div>`,626,922,390,196,2,14,`background:${C.pink};color:${C.ink};border-radius:26px;`),
 cut('peony',890,1128,184,8,15),
 // bahagian
 photo('dompet',640,1130,300,300,0,4),
 stick(T.kewangan,566,1352,-3,17,'font:72px/1 Bowlby',C.hot),
 card(`<div style="font:30px Elite;margin-bottom:8px">RESIT 2027</div><div style="font:22px/1.65 Elite;text-align:left">${T.resit.map(r=>row(...r)).join('')}<div style="border-top:2px dashed;margin-top:6px;padding-top:6px">${row(...T.status)}</div></div>`,812,1404,244,232,4,16,`background:#fffdf8;color:${C.ink};display:block;padding:22px 24px;`),
 // FAITH, REST, KATA2
 pola('masjid','doa, usaha, tawakal',24,1232,270,340,-3,8), pola('jalan','peaceful walks',302,1306,250,316,3,7),
 card('Consistency<br>over perfection',340,1196,280,100,-2,13,`background:${C.lilac};font:500 32px/1.15 Playfair;color:${C.ink};`),
 photo('journal',0,1590,330,330,0,3), photo('planner',330,1600,330,320,0,2), cut('barang',566,1650,270,-6,13), stick(T.barang,578,1620,-5,17,'font:58px/1 Vibes',C.ink),
 photo('bunga',660,1600,420,320,0,2),
 stick('percaya proses',24,1836,-4,14,'font:42px/1 Chewy',C.deep),
 card('Healthy Body<br>Healthy Mind<br>Healthy Soul',318,1770,230,134,-2,14,`background:${C.cream};font:500 29px/1.25 Playfair;color:${C.ink};`),
 card('be kind<br>to yourself',572,1476,220,124,-5,15,`background:${C.blue};font:700 40px/.95 Gaegu;color:${C.ink};`),
 stick('positive vibes only',672,1858,-2,15,'font:46px/1 Chewy',C.hot),
 bow(454,392,92,-14), bow(12,1560,96,-12,C.deep), bow(975,1330,86,14), heart(742,1440,62,10,'g2'),
 spark(588,880,46),spark(622,914,26),spark(1010,1690,46,'#fff'),spark(300,250,40,'#fff')
];
const page=`<style>${fonts}*{margin:0}body{width:1080px;height:1920px;position:relative;overflow:hidden;background:radial-gradient(circle at 30% 40%,#fdeaf1,transparent 60%),linear-gradient(160deg,#fbe3ec,#e4eefa)}</style>${H.join('')}`;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:2});await p.setContent(page);await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:D+'/hasil/vision-board-2027.png'});await p.screenshot({path:D+'/hasil/semak.jpg',type:'jpeg',quality:80,scale:'css'});await b.close()})();
