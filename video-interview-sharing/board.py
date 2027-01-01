import subprocess,json
P=[("1","COVER STORY",1.9,"0:00–0:03","Hook: terlepas sehari? This is for you","Zoom-through cut"),
("2","PHONE MOCKUP",10.4,"0:03–0:12","Report card Disember dalam telefon 3D","[ANGKA] muncul di belakang kepala"),
("3","BIG NUMBER + DOODLE",12.7,"0:12–0:25","[ANGKA], cabaran potluck, WOW!","Glass cut"),
("4","DOODLE + TIMELINE",33.3,"0:25–0:44","Tak perfect pun, Okt → Dis, [ANGKA]","Hasil setiap orang berbeza"),
("5","FRAME BREAK",48.9,"0:44–0:52","Dulu: game over, kena restart","You terkeluar dari frame + glass cut"),
("6","UI WORLD",57.4,"0:52–1:07","16/21 hari, snap makanan, submit","Zoom-through cut"),
("7","TIP 1: PROTEIN",71.9,"1:07–1:27","Breakfast + dinner: protein shake","Teks belakang kepala"),
("8","ORBIT ⭐ HERO",90.5,"1:27–1:48","Makanan berpusing keliling you","Lunch prep + glass cut"),
("9","TIP 2: DOODLE",113,"1:48–2:02","Makan simple, telur dadar + carrot","Zoom-through cut"),
("10","GLASS CHECKLIST",133.9,"2:02–2:15","Tanpa kuah, double protein, sayur","Phone transition"),
("11","TIP 3: PHONE WORLD",144,"2:15–2:30","Rekod makan, nampak pattern","Zoom-through cut"),
("12","NEXT MEAL",153.4,"2:30–2:34","Terlepas? Sambung next meal","Glass cut"),
("13","BONUS: SUPPORT",163,"2:34–2:51","Join coaching, fakta 29%","Zoom-through cut"),
("14","CTA",174.7,"2:51–2:59","Komen MENU + follow, like, share","let's stay fit together!")]
c=""
for n,t,s,tm,d,x in P:
    subprocess.run(["ffmpeg","-v","error","-y","-ss",str(s),"-i","master.mp4","-frames:v","1","-vf","scale=540:-1","-q:v","2",f"web/b{n}.jpg"])
    c+=f'<div class=c><div class=i><img src=b{n}.jpg><b>{n}</b><i>{tm}</i></div><h3>{t}</h3><p>{d}</p><p class=x>✦ {x}</p></div>'
open("web/board.html","w").write('''<meta charset=utf8><style>@font-face{font-family:P;src:url(a/pxb.ttf);font-weight:800}@font-face{font-family:P;src:url(a/psb.ttf);font-weight:600}@font-face{font-family:S;src:url(a/pac.ttf)}*{margin:0;box-sizing:border-box}body{width:1600px;padding:50px;font:600 19px/1.4 P,"Noto Color Emoji";color:#4a2740;background:linear-gradient(160deg,#ffd3e8,#fbeef6 50%,#c6e8ff)}h1{font:400 64px/1.4 S;color:#ff5fa5;text-align:center}h1+p{text-align:center;font-size:24px;margin:16px 0 34px}.g{display:flex;flex-wrap:wrap;gap:24px;justify-content:center}.c{width:280px;background:#fff;border-radius:26px;padding:14px 14px 18px;box-shadow:0 12px 30px #4a274022}.i{position:relative}.i img{width:252px;height:448px;border-radius:18px;display:block}.i b{position:absolute;left:-8px;top:-8px;width:50px;height:50px;border-radius:50%;background:#ff7eb6;color:#fff;display:grid;place-items:center;font-size:22px;font-weight:800;border:4px solid #fff}.i i{position:absolute;right:8px;bottom:8px;background:#34132bcc;color:#fff;font-style:normal;font-size:16px;padding:3px 12px;border-radius:20px}h3{font-weight:800;font-size:21px;margin:14px 0 2px;color:#ff5fa5}p{font-size:17px}.x{color:#2f86bd;margin-top:4px}</style><h1>my fitdiary: storyboard</h1><p>Achievement story Disember 2026 · 2:59 · 12 klip ikut susunan asal</p><div class=g>'''+c+'</div>')
open("b.js","w").write("const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1600,height:900},deviceScaleFactor:1.5});await p.goto('file://'+__dirname+'/web/board.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'storyboard.jpg',type:'jpeg',quality:90,fullPage:true});await b.close()})()")
subprocess.run(["node","b.js"])
