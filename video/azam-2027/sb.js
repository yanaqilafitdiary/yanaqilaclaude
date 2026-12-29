const src=fs=>require('fs').readFileSync(__dirname+'/'+fs,'utf8');
process.argv[2]=process.argv[2]||'node_modules';
eval(src('lib.js')+src('body.js')+`
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});
const fr=(s,i)=>'<section id="s'+(i+1)+'" style="position:relative;width:1080px;height:1920px;overflow:hidden;background:'+s.bg+'">'+s.h+cap(s.c)+brand+'</section>';
await p.setContent('<style>'+fonts+'*{margin:0}</style>'+SC.map(fr).join(''));await p.evaluate(()=>document.fonts.ready);
const im=[];for(let i=1;i<=SC.length;i++)im.push('data:image/jpeg;base64,'+(await p.locator('#s'+i).screenshot({type:'jpeg',quality:92})).toString('base64'));
await p.setViewportSize({width:2320,height:1400});
await p.setContent('<style>'+fonts+'*{margin:0;box-sizing:border-box}body{background:#fff5f8;padding:60px;color:#46343d}h1{font:64px Chewy;color:#ec6f9c}h2{font:700 38px Gaegu;margin:6px 0 36px}main{display:grid;grid-template-columns:repeat(4,1fr);gap:44px 36px}img{width:100%;border-radius:26px;display:block;box-shadow:0 8px 22px #46343d33}b{font:34px Chewy;color:#5a9cc9;display:block;padding:18px 0 6px}q,q+p{quotes:none;display:block;font:700 34px/1.2 Gaegu}q+p{font-weight:700;color:#a8577a;margin-top:8px}</style><h1>Storyboard: Azam diet 2027 aku BUKAN “nak kurus”</h1><h2>Collage hidup dengan muka sebenar awak · 9:16 · ±41 saat'+(KJ?'':' · kepala biru = tempat foto awak')+'</h2><main>'+SC.map((s,i)=>'<div><img src="'+im[i]+'"><b>'+(i+1)+'. '+s.n+' · '+s.t+'</b><q>'+s.vo+'</q><p>'+s.fx+'</p></div>').join('')+'</main>');
await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:KJ?'gambar/storyboard-muka.png':'storyboard.png',fullPage:true});await b.close()})()`);
