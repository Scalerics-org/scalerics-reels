# voceo.py toma...: porcentaje de ventanas con voz (autocorrelación > 0,5) entre las sonoras: susurro real < ~25
import subprocess,array,sys
import numpy as np
for f in sys.argv[1:]:
    a=np.array(array.array('h',subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout),float); N=640; v=[]; M=max((a[i:i+N]**2).mean() for i in range(0,len(a)-N,320))
    for i in range(0,len(a)-N,320):
        w=a[i:i+N]-a[i:i+N].mean(); e=(w**2).mean()
        if e<M*.003: continue
        c=np.correlate(w,w,'full')[N-1:]; v.append((c[50:200]/c[0]).max()>.5)
    print(f.split('/')[-1],round(len(a)/16000,2),'s · con voz',round(100*np.mean(v)),'%')
