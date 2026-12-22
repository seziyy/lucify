import sys,glob
from PIL import Image
d=sys.argv[1];out=sys.argv[2]
fs=sorted(glob.glob(d+'/f*.png'))
ims=[Image.open(f).convert('RGB') for f in fs]
# shared palette from a sample of frames
sample=Image.new('RGB',(960,540*8))
step=max(1,len(ims)//8)
for i in range(8): sample.paste(ims[min(i*step,len(ims)-1)],(0,540*i))
pal=sample.quantize(colors=128,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE)
q=[im.quantize(palette=pal,dither=Image.Dither.NONE) for im in ims]
dur=[83]*len(q);dur[-1]=2600
q[0].save(out,save_all=True,append_images=q[1:],duration=dur,loop=0,optimize=True)
