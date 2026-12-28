import sys,numpy as np,onnxruntime as ort
from PIL import Image,ImageOps
src,out,model=sys.argv[1:4]
im=ImageOps.exif_transpose(Image.open(src)).convert('RGB');print(im.size)
if 'biref' in model: mean,std=np.array([.485,.456,.406]),np.array([.229,.224,.225])
else: mean,std=.5,1.
x=((np.asarray(im.resize((1024,1024),3))/255.-mean)/std).transpose(2,0,1)[None].astype('float32')
s=ort.InferenceSession(model);y=s.run(None,{s.get_inputs()[0].name:x})[0][0,0]
if 'biref' in model: y=1/(1+np.exp(-y))
y=(y-y.min())/(y.max()-y.min())
Image.fromarray((y*255).astype('uint8')).resize(im.size,3).save(out)
