import sys,numpy as np
from PIL import Image,ImageFilter
D='img/'
def L(f): return np.asarray(Image.open(f).convert('L'),float)/255
a,b=L(sys.argv[1]),L(sys.argv[2]); h,w=a.shape
y,x=np.mgrid[0:h,0:w]/w
# faint sheen of glass inside the lens
cx,cy,r=.5,.592*h/w,.2
d=np.hypot(x-cx,y-cy); d2=np.hypot(x-cx-.03,y-cy-.05)
sheen=np.clip((r-d)/.012,0,1)*np.clip((d2-.185)/.06,0,1)*.17
a=1-(1-a)*(1-sheen); b=1-(1-b)*(1-sheen)
# glow around the lit flash, fading to nothing at the picture edge
core=Image.fromarray((np.clip((b-.93)/.07,0,1)*(y<.17)*(abs(x-.5)<.18)*255).astype('uint8'))
g=sum(k*np.asarray(core.filter(ImageFilter.GaussianBlur(s*w)),float)/255 for k,s in((.5,.012),(.7,.04),(.7,.1)))
edge=np.clip(np.minimum.reduce([x,1-x,y*3,h/w-y])/.12,0,1)
b=1-(1-b)*(1-np.clip(g*edge,0,1))
for n,i in(('camera',a),('camera-flash',b)): Image.fromarray((np.clip(i,0,1)*255).astype('uint8')).save(D+n+'.jpg',quality=84,optimize=True,progressive=True)
