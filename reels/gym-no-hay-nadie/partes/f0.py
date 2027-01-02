# f0.py toma.wav...: tono fundamental (autocorrelación, 40 ms) cada 30 ms, y nivel en dB
import sys,wave
import numpy as np
for f in sys.argv[1:]:
    w=wave.open(f); sr=w.getframerate(); a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768; o=[]
    for i in range(0,len(a)-1920,1440):
        s=a[i:i+1920]; db=20*np.log10(np.sqrt((s**2).mean())+1e-9); s=s-s.mean()
        if db<-38: o.append('.'); continue
        c=np.correlate(s,s,'full')[1919:]; lo,hi=sr//350,sr//75; k=lo+int(c[lo:hi].argmax()); o.append('%d'%(sr/k) if c[k]>.4*c[0] else 'x')
    print(f.split('/')[-1],round(len(a)/sr,2),' '.join(o))
