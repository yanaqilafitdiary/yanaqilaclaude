import sys,numpy as np
from PIL import Image,ImageOps,ImageFilter,ImageEnhance
from scipy import ndimage as N
from pymatting import estimate_foreground_ml
i=ImageOps.exif_transpose(Image.open(sys.argv[1])).convert('RGB')
a=np.asarray(Image.open(sys.argv[2]))/255.
a=np.clip((a-.08)/.84,0,1)
l,n=N.label(a>.3);k=1+np.argmax(N.sum(a>.3,l,range(1,n+1)));a=a*N.binary_dilation(l==k,iterations=4)
f=estimate_foreground_ml(np.asarray(i)/255.,a)
# cahaya sahaja: angkat bayang, kontras & warna lembut
Y=f@[.299,.587,.114];Y2=Y**.82;Y2=Y2+.05*np.sin((Y2-.5)*2*np.pi)*.5
f=np.clip(f*(Y2/np.maximum(Y,.02))[...,None].clip(0,1.7),0,1)
o=Image.fromarray((f*255).astype('uint8'));o=ImageEnhance.Color(o).enhance(1.06).filter(ImageFilter.UnsharpMask(2,40,2))
o.putalpha(Image.fromarray((a*255).astype('uint8')));print(o.size,o.getbbox());o.save(sys.argv[3])
b=Image.new('RGB',(o.width*2,o.height),(120,220,120));b.paste(i,(0,0));b.paste(o,(o.width,0),o);b.resize((1500,1000)).save(sys.argv[4])
