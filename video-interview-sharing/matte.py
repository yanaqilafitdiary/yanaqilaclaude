import cv2,numpy as np,sys,os,mediapipe as mp
from mediapipe.tasks import python as P
from mediapipe.tasks.python import vision as V
k=int(sys.argv[1]);rs=[tuple(map(int,a.split("-"))) for a in sys.argv[2:]]
cv2.setNumThreads(1)
S=V.ImageSegmenter.create_from_options(V.ImageSegmenterOptions(base_options=P.BaseOptions(model_asset_path="dl/selfie.tflite"),output_confidence_masks=True))
def gf(I,p,r,e):
    b=lambda x:cv2.blur(x,(r,r));mi,mp_=b(I),b(p);a=(b(I*p)-mi*mp_)/(b(I*I)-mi*mi+e);return b(a)*I+b(mp_-a*mi)
os.makedirs("web/m",exist_ok=True)
fs=[f for a,b in rs for f in range(a,b)][k::4]
if k==9:fs=[int(float(x)*30+.5) for x in open("need.txt").read().split()]
for f in fs:
    im=cv2.imread(f"web/f/{f:05d}.jpg")
    m=S.segment(mp.Image(image_format=mp.ImageFormat.SRGB,data=cv2.cvtColor(im,cv2.COLOR_BGR2RGB).copy())).confidence_masks[-1].numpy_view().squeeze().astype(np.float32)
    m=cv2.resize(m,(im.shape[1],im.shape[0]));g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY).astype(np.float32)/255
    a=gf(g,m,25,1e-4);a=np.clip((a-.35)/.4,0,1)
    cv2.imwrite(f"web/m/{f:05d}.webp",np.dstack([im,(a*255).astype(np.uint8)]),[cv2.IMWRITE_WEBP_QUALITY,88])
