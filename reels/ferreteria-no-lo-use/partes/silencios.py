# silencios.py toma.wav...: huecos internos (RMS 20 ms < -38 dB, >= 0,08 s)
import sys,wave,array,math
for f in sys.argv[1:]:
    w=wave.open(f); a=array.array('h',w.readframes(w.getnframes())); n=960; r=[10*math.log10(sum(v*v for v in a[i:i+n])/n/2**30+1e-10) for i in range(0,len(a)-n,n)]; o=[];i=0
    while i<len(r):
        j=i
        while j<len(r) and r[j]<-38: j+=1
        if j-i>=4: o.append('%.2f-%.2f'%(i*.02,j*.02))
        i=max(j,i+1)
    print(f.split('/')[-1],round(len(a)/48000,2),o)
