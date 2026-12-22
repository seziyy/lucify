# Usage: /usr/local/bin/python3 -I make_gif.py <frames-dir> <out.gif>
import sys,glob
from PIL import Image
fr=sorted(glob.glob(sys.argv[1]+'/f*.png'))
ims=[Image.open(f).convert('RGB') for f in fr]
sample=ims[::4]+[ims[-1]]
sheet=Image.new('RGB',(960,540*len(sample)))
for i,im in enumerate(sample): sheet.paste(im,(0,540*i))
pal=sheet.quantize(256,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE)
q=[im.quantize(palette=pal,dither=Image.Dither.NONE) for im in ims]
dur=[[80,90,80][i%3] for i in range(len(q))]; dur[-1]=2500
q[0].save(sys.argv[2],save_all=True,append_images=q[1:],loop=0,duration=dur,optimize=True,disposal=1)
print(len(q),'frames',sum(dur)/1000,'s')
