// Guna: node build.js <folder node_modules yang ada @fontsource>
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const NM=process.argv[2],OUT=__dirname;
const DST=`${OUT}/hasil`;fs.mkdirSync(DST,{recursive:true});
const font=(fam,pkg,w=400,st='normal')=>{const b=fs.readFileSync(path.join(NM,'@fontsource',pkg,'files',`${pkg}-latin-${w}-${st}.woff2`)).toString('base64');
 return `@font-face{font-family:'${fam}';font-weight:${w};font-style:${st};src:url(data:font/woff2;base64,${b})}`};
const fonts=[font('Abril','abril-fatface'),font('Bowlby','bowlby-one'),font('Elite','special-elite'),font('Playfair','playfair-display',700,'italic'),font('Gaegu','gaegu',700),font('Chewy','chewy')].join('');
let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
const P={pink:'#f9b9cf',hot:'#ec6f9c',blush:'#fde6ee',blue:'#b9dcf3',deep:'#5a9cc9',sky:'#e4f2fb',cream:'#fffaf1',ink:'#46343d',butter:'#fff0b8'};
const box=(x,y,w,h,r,inner,z=1)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h?h+'px':'auto'};transform:rotate(${r}deg);z-index:${z}">${inner}</div>`;
const torn=(w,h)=>{let a=[];const n=26,m=Math.round(n*h/w)+4;
 for(let i=0;i<=n;i++)a.push(`${i/n*100}% ${R()*12}px`);for(let i=1;i<=m;i++)a.push(`calc(100% - ${R()*10}px) ${i/m*100}%`);
 for(let i=n;i>=0;i--)a.push(`${i/n*100}% calc(100% - ${R()*14}px)`);for(let i=m-1;i>0;i--)a.push(`${R()*10}px ${i/m*100}%`);return `polygon(${a.join(',')})`};
const paper=(x,y,w,h,r,bg,inner='',z=1)=>box(x,y,w,h,r,`<div style="filter:drop-shadow(0 7px 9px #46343d38);width:100%;height:100%"><div style="clip-path:${torn(w,h)};background:#fff;width:100%;height:100%;padding:9px;box-sizing:border-box"><div style="clip-path:${torn(w,h)};background:${bg};width:100%;height:100%;box-sizing:border-box">${inner}</div></div></div>`,z);
const ging=c=>`repeating-linear-gradient(0deg,${c}77 0 34px,transparent 34px 68px),repeating-linear-gradient(90deg,${c}77 0 34px,transparent 34px 68px),#fff`;
const grid=c=>`linear-gradient(${c} 2px,transparent 2px) 0 0/44px 44px,linear-gradient(90deg,${c} 2px,transparent 2px) 0 0/44px 44px,#fffdf8`;
const dots=(c,b)=>`radial-gradient(${c} 9px,transparent 10px) 0 0/54px 54px,${b}`;
const lines=`repeating-linear-gradient(transparent 0 58px,#b9dcf3 58px 61px),#fffdf8`;
const tape=(x,y,r,c=P.pink,w=190,z=8)=>box(x,y,w,50,r,`<div style="height:100%;opacity:.86;background:repeating-linear-gradient(45deg,${c} 0 14px,#ffffffaa 14px 24px),${c};clip-path:polygon(0 0,3% 25%,0 50%,3% 75%,0 100%,100% 100%,97% 75%,100% 50%,97% 25%,100% 0)"></div>`,z);
// gaya setiap keratan perkataan
const ST=[`font-family:Abril;background:#fff;color:${P.ink}`,`font-family:Bowlby;background:${P.hot};color:#fff;font-size:.8em`,`font-family:Playfair;font-style:italic;font-weight:700;background:${P.blue};color:${P.ink}`,`font-family:Elite;background:${P.butter};color:${P.ink};font-size:.92em`,`font-family:Chewy;background:${P.pink};color:${P.ink}`,`font-family:Bowlby;background:${P.ink};color:${P.blush};font-size:.8em`,`font-family:Abril;background:${P.deep};color:#fff`];
const cut=()=>`polygon(${R()*3}% ${R()*8}%,${97+R()*3}% ${R()*8}%,${97+R()*3}% ${92+R()*8}%,${R()*3}% ${92+R()*8}%)`;
const word=(t,s)=>`<span style="filter:drop-shadow(0 5px 5px #46343d40);transform:rotate(${(R()*7-3.5).toFixed(1)}deg);display:inline-block"><span style="display:inline-block;padding:.12em .26em .16em;line-height:1.05;white-space:nowrap;clip-path:${cut()};${ST[s]}">${t}</span></span>`;
const title=(x,y,w,rows,al='flex-start',z=6)=>box(x,y,w,0,0,rows.map(([sz,...ws])=>`<div style="display:flex;justify-content:${al};align-items:center;gap:12px;margin-bottom:8px;font-size:${sz}px">${ws.map(([t,s])=>word(t,s)).join('')}</div>`).join(''),z);
const ransom=(t,o=0)=>[...t].map((c,i)=>[c,[1,0,2,4,6,3,5][(i+o)%7]]);
const note=(t,sz=46)=>`<div style="font:700 ${sz}px/1.28 Gaegu;color:${P.ink};padding:44px 46px">${t}</div>`;
// stiker
const svg=(x,y,s,r,vb,c,z=9)=>box(x,y,s,s,r,`<svg viewBox="${vb}" width="${s}" height="${s}" style="overflow:visible;filter:drop-shadow(0 5px 5px #46343d38)">${c}</svg>`,z);
const O='stroke="#fff" stroke-width="7" stroke-linejoin="round" paint-order="stroke"';
const heart=(x,y,s,r,c=P.hot)=>svg(x,y,s,r,'0 0 100 100',`<path ${O} fill="${c}" d="M50 88C10 58 6 38 12 26 20 10 42 12 50 30 58 12 80 10 88 26 94 38 90 58 50 88Z"/>`);
const star=(x,y,s,r,c=P.butter)=>svg(x,y,s,r,'0 0 100 100',`<path ${O} fill="${c}" d="M50 6 63 36 95 39 71 60 78 92 50 75 22 92 29 60 5 39 37 36Z"/>`);
const flower=(x,y,s,r,c=P.blue)=>svg(x,y,s,r,'0 0 100 100',[0,72,144,216,288].map(a=>`<circle ${O} cx="50" cy="26" r="20" fill="${c}" transform="rotate(${a} 50 50)"/>`).join('')+[0,72,144,216,288].map(a=>`<circle cx="50" cy="26" r="20" fill="${c}" transform="rotate(${a} 50 50)"/>`).join('')+`<circle cx="50" cy="50" r="13" fill="${P.butter}"/>`);
const bow=(x,y,s,r,c=P.pink)=>svg(x,y,s,r,'0 0 120 100',`<g ${O} fill="${c}"><path d="M54 50 34 94 52 86 60 54 68 86 86 94 66 50Z"/><path d="M60 42C40 8 10 8 8 24 6 44 8 66 20 68 36 68 50 56 60 42Z"/><path d="M60 42C80 8 110 8 112 24 114 44 112 66 100 68 84 68 70 56 60 42Z"/><rect x="48" y="30" width="24" height="26" rx="9" fill="${P.hot}"/></g>`);
const arrow=(x,y,s,r)=>svg(x,y,s,r,'0 0 100 100',`<path d="M8 20C40 8 78 28 80 78M62 62 81 82 94 58" fill="none" stroke="${P.hot}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`);
const num=(n,x,y,r,c)=>box(x,y,210,210,r,`<div style="filter:drop-shadow(0 7px 7px #46343d40)"><div style="width:210px;height:210px;border-radius:50%;background:${c};border:10px solid #fff;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font:130px Abril;color:#fff;padding-bottom:18px">${n}</div></div>`,9);
const size=f=>{const b=fs.readFileSync(f);let i=2;while(i<b.length){const m=b[i+1],l=b.readUInt16BE(i+2);if(m>=0xc0&&m<=0xc3)return[b.readUInt16BE(i+7),b.readUInt16BE(i+5)];i+=2+l}};
// foto album: bingkai putih + penjuru foto; cap = ruang tulisan bawah
const pic=(n,x,y,w,r,cap='',z=4,c=P.pink)=>{const f=`${OUT}/gambar/${n}.jpg`,[a,b]=size(f),h=Math.round((w-36)*b/a);
 const t=(p,g)=>`<div style="position:absolute;${p};width:78px;height:78px;background:linear-gradient(${g},${c} 50%,transparent 50.5%)"></div>`;
 return box(x,y,w,0,r,`<div style="background:#fff;padding:18px 18px ${cap?74:18}px;box-sizing:border-box;box-shadow:0 9px 18px #46343d45;position:relative"><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}" style="display:block;width:100%;height:${h}px">${cap?`<div style="position:absolute;bottom:12px;left:0;right:0;text-align:center;font:700 42px Gaegu;color:${P.ink}">${cap}</div>`:''}${t('left:-7px;top:-7px','135deg')}${t('right:-7px;top:-7px','225deg')}${t('left:-7px;bottom:-7px','45deg')}${t('right:-7px;bottom:-7px','315deg')}</div>`,z)};
// muka surat album dengan gelang di kiri
const album=(bg,c)=>box(44,34,1006,1282,0,`<div style="width:100%;height:100%;border-radius:12px 34px 34px 12px;background:${c};box-shadow:10px 10px 0 -2px #fff,0 10px 26px #46343d40"><div style="width:100%;height:100%;border-radius:inherit;background:${bg}"></div></div>`,0)
 +[0,1,2,3,4,5].map(i=>box(12,120+i*210,78,34,0,`<div style="position:absolute;right:0;top:2px;width:30px;height:30px;border-radius:50%;background:#46343d55"></div><div style="position:absolute;left:0;top:7px;width:66px;height:20px;border-radius:12px;background:linear-gradient(#fff,#e9a9bf 55%,#c9809b);box-shadow:0 3px 4px #46343d40"></div>`,20)).join('');
const swipe=box(770,1246,240,0,-3,`<div style="font:700 44px Gaegu;color:${P.ink};text-align:right">swipe &rarr;</div>`,12);
const hand=(x,y,w,r,t,sz=48,al='center',z=9)=>box(x,y,w,0,r,`<div style="font:700 ${sz}px/1.2 Gaegu;color:${P.ink};text-align:${al}">${t}</div>`,z);
const S=[
{n:'Cover',bg:ging(P.pink),h:album('none',P.cream)
 +title(110,76,880,[[92,['my',0],['STS',1],['Jan',2],['2027',3]],[128,...ransom('ALBUM')]],'center')
 +pic('geng',120,425,860,-2)+hand(665,1135,330,-3,'the best kind<br>of circle &hearts;',42)+tape(450,402,-4,P.blue,220)
 +paper(110,1120,520,150,-3,P.butter,`<div style="font:700 46px/1.15 Gaegu;color:${P.ink};text-align:center;padding-top:16px">STS Bahasa Central<br><span style="font-size:39px">Success Training Seminar</span></div>`,8)
 +bow(860,975,150,10)+flower(85,380,120,-10)+swipe+(seed=1299318421,'')},
{n:'Ukhuwah',bg:dots('#ffffff',P.blue),h:album('none',P.cream)
 +title(110,76,880,[[104,...ransom('UKHUWAH')],[72,['yang',3],['buat',0],['rindu',4]]],'center')
 +pic('selfie',170,375,730,2,'',4,P.blue)+tape(430,352,3,P.pink)
 +paper(105,1040,720,225,-2,P.blush,note('Datang seminar nak cari ilmu,<br>balik dapat ilmu + keluarga baru.<br>Alhamdulillah &hearts;',42).replace('padding:44px 46px','padding:28px 40px'),8)
 +star(870,930,130,12)+flower(845,1090,120,8,P.pink)+heart(90,800,100,-14)+swipe},
{n:'Positive circle',bg:ging(P.blue),h:album('none',P.cream)
 +title(110,70,880,[[84,['positive',2]],[96,...ransom('CIRCLE',1)]],'center')
 +pic('ramai',105,365,590,-2,'',5)+tape(300,340,-5,P.blue)
 +pic('cermin',690,385,320,4,'',4,P.blue)+pic('dekat',685,735,325,-3,'',6,P.butter)
 +tape(790,362,6,P.pink,140)+tape(780,712,-5,P.butter,140)
 +paper(105,1135,640,150,-1.5,P.sky,`<div style="font:700 44px/1.2 Gaegu;color:${P.ink};text-align:center;padding-top:18px">Saling support, saling ingatkan,<br>saling doakan &hearts;</div>`,8)
 +bow(905,215,115,12)+star(815,1115,100,-10)+swipe+(seed=1451179404,'')},
{n:'Ilmu hari ini',bg:dots('#ffffff',P.pink),h:album(lines,'#fff')
 +title(110,76,880,[[84,['apa',3],['i',1],['belajar',2]],[92,...ransom('HARINI')]],'center')
 +pic('slaid',200,360,660,-2)+tape(430,338,-4,P.blue)
 +[['Banyak ilmu nutrition',P.pink],['Circle yang hebat',P.blue],['Inspirasi dari kawan-kawan yang<br>dah lose weight dari 1kg sampai<br>lebih 40kg*',P.butter]].map(([t,c],i)=>heart(125,920+i*76,66,-8,[P.hot,P.deep,'#f2b84b'][i])+box(215,920+i*76,780,0,0,`<span style="font:700 49px/1.2 Gaegu;color:${P.ink};background:linear-gradient(transparent 62%,${c} 62% 94%,transparent 94%);-webkit-box-decoration-break:clone">${t}</span>`,6)).join('')
 +hand(215,1262,560,0,'*Hasil setiap individu berbeza.',34,'left')+flower(865,800,130,10)+star(95,700,110,-12)+box(830,1256,190,0,-3,`<div style="font:700 42px Gaegu;color:${P.ink};text-align:right">swipe &rarr;</div>`,12)},
{n:'Lost 8kg',bg:(globalThis.sd=seed,dots('#ffffff',P.blue)),h:album('none',P.cream)
 +title(110,76,880,[[108,['alhamdulillah',2]],[132,['i',0],['lost',4],['8KG!',1]]],'center')
 +pic('stage',105,420,890,-2,'declare atas stage tadi!',4,P.pink)+tape(450,392,-4,P.butter,220)
 +paper(190,1095,700,135,-1.5,P.blush,`<div style="font:700 52px Gaegu;color:${P.ink};text-align:center;padding-top:30px">masyaaAllah tabarakallah &hearts;</div>`,8)
 +hand(115,1256,560,0,'*Hasil setiap individu berbeza.',34,'left')
 +star(85,310,120,-12)+flower(895,1010,120,10,P.pink)+bow(890,325,120,12)+swipe+(seed=globalThis.sd,'')},
{n:'Hadiah',bg:ging(P.pink),h:album('none',P.cream)
 +title(110,76,880,[[100,['thank',2],['you',1]],[62,['for',3],['the',0],['precious',4],['&amp;',6],['valuable',2]],[92,...ransom('GIFT',1)]],'center')
 +pic('beg',105,475,460,-4,'cute kan?')+pic('botol',575,515,420,4,'my new bottle!',5,P.blue)
 +tape(240,452,-6,P.blue)+tape(695,492,5,P.butter)
 +paper(130,1110,580,130,-2,P.blush,`<div style="font:700 52px Gaegu;color:${P.ink};text-align:center;padding-top:28px">hadiah dari coach i &hearts;</div>`,8)
 +bow(110,325,130,-12)+heart(850,350,100,12)+swipe},
{n:'Water intake',bg:dots('#ffffff',P.blue),h:album('none',P.sky)
 +title(110,76,880,[[92,['water',2],['intake',4]],[104,...ransom('CHECK!')]],'center')
 +pic('air',110,375,560,-3,'hydrated era',4,P.pink)+tape(290,352,-5,P.pink)
 +paper(610,430,395,385,3,P.butter,note('Sis dah guna utk topup water intake!',56),8)
 +box(670,860,330,0,-4,`<div style="text-align:center;filter:drop-shadow(0 6px 6px #46343d40)"><div style="background:${P.hot};border:10px solid #fff;border-radius:50%;width:310px;height:310px;box-sizing:border-box;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center"><div style="font:700 40px/1 Gaegu">tau2 dah</div><div style="font:112px/1 Abril">3.5L</div><div style="font:700 36px/1.1 Gaegu">settle<br>utk harini!</div></div></div>`,9)
 +star(890,330,110,10)+flower(90,1190,110,-8,P.pink)+swipe},
{n:'Penutup',bg:ging(P.pink),h:album('none',P.cream)
 +title(110,76,880,[[84,['kawan',2],['baik,',0],['tabiat',3]],[104,...ransom('BAIK',4),['!',5]]],'center')
 +pic('duo1',100,395,445,-4,'',4,P.blue)+pic('duo2',550,440,445,4,'',5,P.pink)
 +tape(230,372,-6,P.pink)+tape(690,418,6,P.blue)
 +paper(110,1010,850,235,-1,P.butter,`<div style="text-align:center;color:${P.ink};padding:22px 20px"><div style="font:700 46px/1.15 Gaegu">Tag kawan yang selalu support korang!</div><div style="font:700 42px/1.2 Gaegu;color:#c43f70">follow, like, share &amp; lets stay fit together!</div><div style="font:44px/1.3 Chewy">@yanaqila.fitdiary</div></div>`,8)
 +heart(480,880,120,-8)+bow(865,270,130,12)+flower(90,905,110,-10)},
];
const slide=(s,i)=>`<section id="s${i+1}" style="position:relative;width:1080px;height:1350px;overflow:hidden;background:${s.bg}">${s.h}</section>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
 await p.setContent(`<style>${fonts}*{margin:0}</style>${S.map(slide).join('')}`);await p.evaluate(()=>document.fonts.ready);
 for(let i=1;i<=S.length;i++)await p.locator('#s'+i).screenshot({path:`${DST}/slide-${i}.png`});
 const im=i=>`data:image/png;base64,${fs.readFileSync(`${DST}/slide-${i}.png`).toString('base64')}`;
 await p.setViewportSize({width:2000,height:1300});
 await p.setContent(`<style>${fonts}*{margin:0}body{background:${P.blush}}main{padding:50px;display:flex;flex-wrap:wrap;gap:34px 30px;justify-content:center;width:1900px}figure{width:450px}img{width:450px;display:block;border-radius:10px;box-shadow:0 6px 18px #46343d30}figcaption{font:700 34px Gaegu;color:${P.ink};text-align:center;padding-top:8px}</style><main>${S.map((s,i)=>`<figure><img src="${im(i+1)}"><figcaption>${i+1}. ${s.n}</figcaption></figure>`).join('')}</main>`);
 await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${DST}/storyboard.png`,fullPage:true});await b.close()})();
