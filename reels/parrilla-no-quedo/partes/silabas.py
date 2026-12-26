# silabas.py toma desde hasta: cada 20 ms, energía (dB) y tono (Hz, autocorrelación)
import sys,wave,array,math
f,a,b=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]); w=wave.open(f'partes/rec/{f}.wav'); x=array.array('h',w.readframes(w.getnframes()))[::6]; sr=8000; o=[]
for i in range(int(a*sr),int(b*sr),160):
    s=x[i:i+320]; e=sum(v*v for v in s)/max(1,len(s)); db=10*math.log10(e/2**30+1e-9)
    if len(s)<320 or db<-40: o.append('%d/-'%db); continue
    m=max(range(22,114),key=lambda L:sum(s[k]*s[k+L] for k in range(200))/math.sqrt(sum(s[k+L]**2 for k in range(200))+1)); o.append('%d/%d'%(db,sr//m))
print(f,' '.join(o))
