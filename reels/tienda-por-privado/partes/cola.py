# cola.py entrada.wav salida.wav: corta la cola por debajo de -42 dB (deja 50 ms, con fundido de 15 ms)
import sys,wave,array
r=wave.open(sys.argv[1]); p=r.getparams(); a=array.array('h',r.readframes(p.nframes)); r.close()
t=32768*10**(-42/20); e=len(a)
while e>1 and abs(a[e-1])<t: e-=1
e=min(len(a),e+2400); a=a[:e]; n=min(720,e)
for i in range(n): a[e-n+i]=int(a[e-n+i]*(1-i/n))
w=wave.open(sys.argv[2],'w'); w.setparams(p); w.writeframes(a.tobytes()); w.close()
