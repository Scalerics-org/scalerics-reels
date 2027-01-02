# golpe.py voz.wav dB ms [desde hasta]: atenúa dB un golpe de oclusiva: la ventana de `ms` centrada en la muestra que más salta entre `desde` y `hasta` (s), con rampas suaves. No cambia la duración
import sys,wave
import numpy as np
f,db,ms=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]); r=wave.open(f); p=r.getparams(); a=np.frombuffer(r.readframes(p.nframes),np.int16).astype(float); r.close(); sr=p.framerate
d0,d1=(float(sys.argv[4]),float(sys.argv[5])) if len(sys.argv)>4 else (0,len(a)/sr); i0,i1=int(d0*sr),int(d1*sr); c=i0+int(np.abs(np.diff(a[i0:i1])).argmax()); n=int(ms*sr/1000); g=np.ones(len(a)); k=10**(-abs(db)/20)
for i in range(max(0,c-n),min(len(a),c+n)): u=min(1,2*(1-abs(i-c)/n)); g[i]=1-(1-k)*u*u*(3-2*u)
b=np.clip(a*g,-32768,32767).astype(np.int16); w=wave.open(f,'w'); w.setparams(p); w.writeframes(b.tobytes()); w.close(); print(f.split('/')[-1],'golpe en %.3f s: %d -> %d'%(c/sr,np.abs(a[max(0,c-n):c+n]).max(),np.abs(b[max(0,c-n):c+n]).max()))
