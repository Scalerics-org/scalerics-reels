# voz.py toma...: tramos con voz (envolvente de 10 ms, umbral -38 dB rel. al pico)
import sys,wave,array,math
for f in sys.argv[1:]:
    w=wave.open(f'partes/rec/{f}.wav'); a=array.array('h',w.readframes(w.getnframes())); n=480
    e=[max(abs(x) for x in a[i:i+n]) for i in range(0,len(a)-n,n)]; mx=max(e); on=None; o=[]; g=0
    for i,v in enumerate(e+[0]*9):
        if v>mx*.035:
            if on is None: on=i
            l=i; g=0
        elif on is not None:
            g+=1
            if g>=6: o.append('%.2f-%.2f'%(on/100,(l+1)/100)); on=None
    print(f,' '.join(o))
