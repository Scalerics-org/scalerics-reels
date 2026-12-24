# deglitch.py entrada.wav salida.wav: silenceremove (medir-tomas.sh) deja UNA muestra casi en cero a los ~30 ms del principio y a los 30-60 ms
# del final, en plena vocal: se interpola con sus vecinas (mismo signo, parecidas entre sí)
import sys,wave,array
r=wave.open(sys.argv[1]); p=r.getparams(); a=array.array('h',r.readframes(p.nframes)); r.close(); n=[]
for i in [*range(1200,1700),*range(max(1700,len(a)-3600),len(a)-900)]:
    if i+2>=len(a): break
    x,y,z=a[i-1],a[i],a[i+1]; m=(x+z)/2
    if x*z>0 and min(abs(x),abs(z))>90 and abs(x-z)<0.45*abs(m) and abs(y)<max(0.3*abs(m),0) and abs(y)<140: a[i]=int(m); n.append((i,y,int(m)))
w=wave.open(sys.argv[2],'w'); w.setparams(p); w.writeframes(a.tobytes()); w.close(); print(sys.argv[1],len(a),n)
