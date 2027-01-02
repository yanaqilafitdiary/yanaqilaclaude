# Guna: python3 crop.py <folder foto asal> ; crop & cerahkan sahaja, muka/badan tidak diubah. flip = betulkan tulisan selfie yang terbalik
import sys,glob
from PIL import Image,ImageOps,ImageEnhance
J={ # nama: (awalan fail, crop pecahan, kecerahan, flip)
'geng':('46ba9fab',(.13,.29,.97,.80),1.04,0),'selfie':('9d5b0225',(.2,.31,1,.93),1.08,0),
'cermin':('34c21423',(.2,.29,.79,.725),1.08,1),'dekat':('9b450eb2',(0,.3,1,.88),1.08,1),
'slaid':('46a18ca1',(.07,.25,1,.66),1.25,0),'beg':('c7edcca8',(.1,.27,1,.8),1.05,0),
'botol':('28e3d219',(0,.17,1,.86),1.05,1),'air':('20fa35c6',(.05,.04,.95,.97),1.45,0),
'stage':('3437ecde',(.03,.3,.93,.645),1.08,0),
'ramai':('8f53f08a',(0,0,1,1),1.0,0),
'duo1':('7a007309',(.1,.3,1,.86),1.05,0),'duo2':('c2569613',(.1,.25,1,.83),1.05,0)}
for n,(f,c,b,fl) in J.items():
    i=ImageOps.exif_transpose(Image.open(glob.glob(f'{sys.argv[1]}/{f}*')[0])).convert('RGB');w,h=i.size
    i=i.crop((int(c[0]*w),int(c[1]*h),int(c[2]*w),int(c[3]*h)))
    if fl:i=ImageOps.mirror(i)
    i=ImageEnhance.Brightness(i).enhance(b);i.thumbnail((1500,1700));i.save(f'gambar/{n}.jpg',quality=92);print(n,i.size)
