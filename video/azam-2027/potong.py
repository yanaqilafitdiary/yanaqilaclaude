# potong kepala + tudung (muka tidak diubah), cerahkan cahaya, border sticker putih
import sys,json,os,numpy as np,onnxruntime as ort
from PIL import Image,ImageOps,ImageDraw,ImageFilter,ImageEnhance
from scipy import ndimage as N
from pymatting import estimate_foreground_ml
from concurrent.futures import ThreadPoolExecutor
# atas, dagu, kiri, kanan (koordinat 1500x2000), poligon tangan
G={1:(130,1490,290,1240,None),2:(80,1350,200,1200,[(470,1360),(620,1300),(745,1350),(812,1430),(808,1560),(822,1690),(745,1705),(742,1800),(360,1800),(330,1560),(400,1440)]),
3:(90,1580,215,1320,None),4:(210,1560,150,1170,None),5:(335,1565,160,1085,None),
6:(140,1415,245,1170,None),7:(75,1350,315,1260,None)}
ALL=list(G)
if len(sys.argv)>2:G={int(k):G[int(k)] for k in sys.argv[2:]}
so=ort.SessionOptions();so.enable_cpu_mem_arena=False;so.enable_mem_pattern=False
need=any(not os.path.exists(f'gambar/m{k}.png') for k in G)
s=ort.InferenceSession(sys.argv[1],so) if need else None;nm=s.get_inputs()[0].name if s else 0;ims={};al={}
for k in G:
    im=ImageOps.exif_transpose(Image.open(f'gambar/f{k}.jpg')).convert('RGB').resize((1500,2000),3);ims[k]=im
    if os.path.exists(f'gambar/m{k}.png'):al[k]=np.asarray(Image.open(f'gambar/m{k}.png'))/255.;continue
    x=((np.asarray(im.resize((1024,1024),3))/255.-[.485,.456,.406])/[.229,.224,.225]).transpose(2,0,1)[None].astype('float32')
    y=1/(1+np.exp(-s.run(None,{nm:x})[0][0,0]));m=Image.fromarray((y*255).astype('uint8')).resize(im.size,3);m.save(f'gambar/m{k}.png');al[k]=np.asarray(m)/255.
del s
def go(k):
    t,ch,l,r,hp=G[k];im=np.asarray(ims[k])/255.;a=np.clip((al[k]-.08)/.84,0,1);H,W=a.shape
    yy,xx=np.mgrid[:H,:W];cx,y0,rx,ry=(l+r)/2,ch-520,(r-l)/2,520+95
    cut=np.where(yy<y0,abs(xx-cx)<rx+400,((xx-cx)/rx)**2+((yy-y0)/ry)**2<1).astype('float32')
    if hp:q=Image.new('L',(W,H));ImageDraw.Draw(q).polygon(hp,fill=255);cut=np.maximum(cut,np.asarray(q)/255.)
    a=a*N.gaussian_filter(cut,2.5);lb,n=N.label(a>.3);a=a*N.binary_dilation(lb==1+np.argmax(N.sum(a>.3,lb,range(1,n+1))),iterations=4)
    f=estimate_foreground_ml(im,al[k].astype('float64'))
    Y=f@[.299,.587,.114];Y2=Y**.82;Y2=Y2+.05*np.sin((Y2-.5)*2*np.pi)*.5
    f=np.clip(f*(Y2/np.maximum(Y,.02))[...,None].clip(0,1.7),0,1)
    o=ImageEnhance.Color(Image.fromarray((f*255).astype('uint8'))).enhance(1.06).filter(ImageFilter.UnsharpMask(2,40,2));o.putalpha(Image.fromarray((a*255).astype('uint8')))
    p=60;c=Image.new('RGBA',(W+2*p,H+2*p));c.paste(o,(p,p));A=np.asarray(c)[...,3]/255.
    d=N.gaussian_filter(N.distance_transform_edt(A<.5),5);w=np.maximum(np.clip(34-d,0,1),A);b=np.full(A.shape+(4,),255,'uint8');b[...,3]=(w*255).astype('uint8')
    c=Image.alpha_composite(Image.fromarray(b),c);bb=c.getbbox();c=c.crop(bb)
    z=1000/(ch-t);c=c.resize((round(c.width*z*.8),round(c.height*z*.8)),3);c.save(f'gambar/k{k}.png')
    # titik asal = bawah dagu; unit: atas kepala ke dagu = 400
    u=.4*z;return k,dict(x=(bb[0]-p-cx)*u,y=(bb[1]-p-ch)*u,w=(bb[2]-bb[0])*u,h=(bb[3]-bb[1])*u)
with ThreadPoolExecutor(2) as e:J=dict(e.map(go,G))
J={str(k):v for k,v in J.items()};J={**(json.load(open('gambar/k.json')) if len(sys.argv)>2 else {}),**J};json.dump(J,open('gambar/k.json','w'));sh=Image.new('RGB',(1960,520),(150,205,235));
for i,k in enumerate(ALL):q=Image.open(f'gambar/k{k}.png');q.thumbnail((275,510));sh.paste(q,(i*280,5),q)
sh.save('gambar/sheet.jpg')
