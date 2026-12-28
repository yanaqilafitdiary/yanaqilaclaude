import sys,numpy as np
from PIL import Image,ImageOps,ImageEnhance
i=ImageOps.exif_transpose(Image.open(sys.argv[1])).convert('RGB');W,H=i.size;print(W,H)
b=[float(v) for v in sys.argv[3].split(',')];i=i.crop((int(b[0]*W),int(b[1]*H),int(b[2]*W),int(b[3]*H)))
f=(np.asarray(i)/255.)**float(sys.argv[4]);i=Image.fromarray((f*255).astype('uint8'))
i=ImageEnhance.Contrast(i).enhance(1.06);ImageEnhance.Color(i).enhance(float(sys.argv[5])).save(sys.argv[2],quality=94)
