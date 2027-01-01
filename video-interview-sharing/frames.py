import json,subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor
d=json.load(open("edl.json"));G="curves=all='0/0 0.25/0.335 0.5/0.625 0.8/0.89 1/1',eq=saturation=1.06,hqdn3d=1.5:1.5:3:3"
def go(c):
    ss=[s for s in d["segs"] if s["c"]==c["c"]]
    expr="+".join(f"between(n,{s['f0']},{s['f0']+s['n']-1})" for s in ss)
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"src/IMG_{c['c']}.mp4","-vf",f"fps=30,select='{expr}',{G},setpts=N/30/TB","-vsync","0","-start_number",str(c["o"]),"-q:v","3","web/f/%05d.jpg"],check=True)
for f in os.listdir("web/f"): os.unlink("web/f/"+f)
with ThreadPoolExecutor(3) as e:list(e.map(go,d["clips"]))
print(len(os.listdir("web/f")),d["total"])
