// node render.js still 1,5,9 out/     |  node render.js video out.mp4 [audio.wav]
const {chromium}=require('playwright'),{spawn,execFileSync}=require('child_process'),fs=require('fs'),path=require('path');
const [,,mode,a,b]=process.argv,FPS=30,url='file://'+path.join(__dirname,'index.html')+'#render';
(async()=>{const br=await chromium.launch();const pg=async()=>{const p=await br.newPage();p.on('pageerror',e=>{console.error(e.message);process.exit(1)});await p.goto(url);await p.evaluate(()=>ready);return p};
if(mode=='still'){fs.mkdirSync(b,{recursive:true});const p=await pg();for(const t of a.split(','))fs.writeFileSync(path.join(b,String(t).padStart(5,'0')+'.jpg'),Buffer.from(await p.evaluate(t=>frame(t),+t),'base64'))}
else{const p0=await pg(),dur=await p0.evaluate(()=>DUR),N=Math.round(dur*FPS),K=4,tmp=fs.mkdtempSync(path.join(require('os').tmpdir(),'r-')),parts=[];
 await Promise.all([...Array(K)].map(async(_,k)=>{const p=await pg(),f=path.join(tmp,k+'.mp4');parts[k]=f;const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',FPS,'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','medium','-crf','19','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',f],{stdio:['pipe','inherit','inherit']});
  for(let i=Math.floor(N*k/K);i<Math.floor(N*(k+1)/K);i++){const d=Buffer.from(await p.evaluate(t=>frame(t),i/FPS),'base64');if(!ff.stdin.write(d))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r))}));
 const l=path.join(tmp,'l.txt');fs.writeFileSync(l,parts.map(f=>`file '${f}'`).join('\n'));execFileSync('ffmpeg',['-v','error','-y','-f','concat','-safe','0','-i',l,...(b?['-i',b,'-c:a','aac','-b:a','192k','-shortest']:[]),'-c:v','copy','-movflags','+faststart',a],{stdio:'inherit'})}
await br.close()})();
