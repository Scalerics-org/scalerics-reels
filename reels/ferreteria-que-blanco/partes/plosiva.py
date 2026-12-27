# plosiva.py voz.wav [dB=-8]: baja la explosión inicial (el pico de la "P") en una ventana de 5 ms con bordes de 2 ms
import sys,wave,array,math
r=wave.open(sys.argv[1]); p=r.getparams(); a=array.array('h',r.readframes(p.nframes)); r.close(); sr=p.framerate; g=10**(float(sys.argv[2] if len(sys.argv)>2 else -8)/20)
n=int(sr*.06); i0=max(range(n),key=lambda i:abs(a[i])); h=int(.0025*sr); b=int(.002*sr); print('pico',round(i0/sr,4),a[i0],'resto',max(abs(v) for v in a[i0+h+b:]))
for i in range(max(0,i0-h-b),min(len(a),i0+h+b)):
    d=abs(i-i0); u=1 if d<=h else 1-(d-h)/b; a[i]=int(a[i]*(1+(g-1)*u))
w=wave.open(sys.argv[1],'w'); w.setparams(p); w.writeframes(a.tobytes()); w.close(); print('ahora',max(abs(v) for v in a[:n]))
