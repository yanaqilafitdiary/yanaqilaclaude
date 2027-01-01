import json
ws=json.load(open("words_raw.json"));T=json.load(open("edl.json"))["total"]/30
# Pembetulan perkataan: (klip, masa mula dalam klip): "teks betul" ("" = buang)
R={}
O=[]
for c,a,s,e,t in ws:
    t2=R.get((c,a),t)
    end=t[-1:] in ".?,"
    if t2=="":
        if O:O[-1]["e"]=e;O[-1]["p"]=O[-1]["p"] or end
        continue
    O.append(dict(c=c,a=a,s=s,e=e,t=t2.strip(".,?"),p=end))
ph=[];cur=[]
KW=set("give up terlepas you journey Disember 2026 report card Alhamdulillah happy cabaran potluck wow Amazing perfect lose weight October coaching 2 November December berbeza game over restart 21 16 snap makanan submit impressed meal plan protein shake breakfast dinner on-the-go ayam ikan telur tempe weekend lunch simple fancy-fancy spaghetti dadar carrot kuah double sayur beli luar rekod makan hukum pattern cheat clean berat badan sambung next Isnin bonus Join support Support system research 29% sustain seorang-seorang coach menu komen follow like share fit together pagi-pagi tips".split())-{"you","card"}
for i,w in enumerate(O):
    if cur and (cur[-1]["c"]!=w["c"] or cur[-1]["p"] or w["s"]-cur[-1]["s"]>1.15 or len(cur)>=4 or sum(len(x["t"])+1 for x in cur)+len(w["t"])>21):ph.append(cur);cur=[]
    cur.append(w)
ph.append(cur)
P=[]
for i,p in enumerate(ph):
    nx=ph[i+1][0]["s"] if i+1<len(ph) else T
    k=[j for j,w in enumerate(p) if w["t"] in KW];nums=[j for j in k if any(c.isdigit() for c in p[j]["t"])]
    hot=set(nums[:1] or k[-1:])
    for a,b in (("meal","plan"),("berat","badan"),("support","system"),("Support","system"),("report","card"),("give","up"),("game","over"),("next","meal"),("double","protein"),("lose","weight")):
        for j in range(len(p)-1):
            if p[j]["t"]==a and p[j+1]["t"]==b and not nums:hot={j,j+1}
    P.append(dict(s=p[0]["s"],e=min(nx,p[-1]["e"]+.5),w=[dict(t=w["t"],s=w["s"],k=int(j in hot)) for j,w in enumerate(p)]))
json.dump(P,open("web/caps.json","w"),ensure_ascii=False)
for p in P:print(f"{p['s']:.2f}"," ".join(("*" if w["k"] else "")+w["t"]+(f"@{w['s']:.1f}" if w["k"] else "") for w in p["w"]),end=" | ")
