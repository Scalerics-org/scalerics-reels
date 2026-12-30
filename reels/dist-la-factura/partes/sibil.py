# sibil.py toma.wav [hasta]: por tramos de 20 ms, energía total y la de >4 kHz (dB), para ver si la "s" existe
import sys,wave,array,math
w=wave.open(sys.argv[1]); a=array.array('h',w.readframes(w.getnframes())); sr=w.getframerate(); h=float(sys.argv[2]) if len(sys.argv)>2 else 9
n=sr//50; out=[]
for i in range(0,min(len(a),int(h*sr))-n,n):
    s=a[i:i+n]; e=sum(v*v for v in s)/n; d=sum((s[k]-2*s[k-1]+s[k-2])**2 for k in range(2,n))/n
    out.append('%.2f:%d/%d'%(i/sr,10*math.log10(e/2**30+1e-9),10*math.log10(d/2**30+1e-9)))
print(sys.argv[1].split('/')[-1],' '.join(out))
