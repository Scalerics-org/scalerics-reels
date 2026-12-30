# entrada.py voz.wav: fundido de entrada de 7 ms contado desde la PRIMERA muestra con sonido (algunas tomas traen ~5 ms de cero); no cambia la duración
import sys,wave,array
r=wave.open(sys.argv[1]); p=r.getparams(); a=array.array('h',r.readframes(p.nframes)); r.close(); i0=next(i for i,v in enumerate(a) if abs(v)>8); n=int(p.framerate*0.007)
for k in range(n): a[i0+k]=int(a[i0+k]*(k/n)**1.5)
w=wave.open(sys.argv[1],'w'); w.setparams(p); w.writeframes(a.tobytes()); w.close()
