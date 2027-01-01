const{chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const R=path.join(__dirname,'web'),T={html:'text/html',js:'text/javascript',json:'application/json',jpg:'image/jpeg',webp:'image/webp',ttf:'font/ttf'};
(async()=>{const srv=http.createServer((q,r)=>{const p=path.join(R,q.url=='/'?'index.html':decodeURI(q.url.split('?')[0]));fs.readFile(p,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[p.split('.').pop()]||''});r.end(b)})}).listen(0);
const b=await chromium.launch();const[,,mode,...a]=process.argv;const pg=await b.newPage({viewport:{width:1080,height:1920}});pg.on('pageerror',e=>console.log('ERR',e.message));await pg.goto('http://127.0.0.1:'+srv.address().port+'/');
if(mode=='still'){for(const t of a){await pg.evaluate(f=>seek(f),Math.round(t*30));await pg.screenshot({path:`st/${t}.jpg`,type:'jpeg',quality:88})}}
else{const[s,e,out]=a;const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-threads','1',out],{stdio:['pipe',2,2]});
for(let f=+s;f<+e;f++){await pg.evaluate(f=>seek(f),f);const j=await pg.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(j))await new Promise(r=>ff.stdin.once('drain',r));if(f%100==0)fs.writeFileSync(out+'.p',String(f))}
ff.stdin.end();await new Promise(r=>ff.on('close',r))}
await b.close();srv.close()})().catch(e=>{console.error(e);process.exit(1)})
