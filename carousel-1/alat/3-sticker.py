import sys,numpy as np
from PIL import Image
from scipy import ndimage as N
o=Image.open(sys.argv[1]);p=60
c=Image.new('RGBA',(o.width,o.height+p));c.paste(o,(0,p))
x0,y0,x1,y1=map(int,sys.argv[3].split(','));c=c.crop((x0,p+y0,x1,p+y1))
a=np.asarray(c)[...,3]/255.
d=N.distance_transform_edt(a<.5);d=N.gaussian_filter(d,5)
w=np.clip(25-d,0,1);w=np.maximum(w,a)
b=np.full(a.shape+(4,),255,'uint8');b[...,3]=(w*255).astype('uint8')
r=Image.alpha_composite(Image.fromarray(b),c);print(r.size);r.save(sys.argv[2])
