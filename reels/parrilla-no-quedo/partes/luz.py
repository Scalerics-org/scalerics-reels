# luz.py png ...: % de píxeles con luminancia < 40/255 y color de la pared en un punto
import subprocess,sys
for f in sys.argv[1:]:
    b=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf','scale=270:480','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    L=[.2126*b[i]+.7152*b[i+1]+.0722*b[i+2] for i in range(0,len(b),3)]
    p=[tuple(b[(y*270+x)*3:(y*270+x)*3+3]) for x,y in ((60,75),(135,75))]
    print(f.split('/')[-1],f"{100*sum(v<40 for v in L)/len(L):.0f}%",p)
