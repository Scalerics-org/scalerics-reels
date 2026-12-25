# golpes.py toma.wav: tramos con voz (envolvente de 5 ms, umbral relativo): inicio, fin, pico. Para contar tac, tac, tac sin STT.
import sys,wave,array
for f in sys.argv[1:]:
    w=wave.open(f); a=array.array('h',w.readframes(w.getnframes())); sr=w.getframerate(); n=sr//200
    e=[max(abs(x) for x in a[i:i+n])/32768 for i in range(0,len(a)-n,n)]; mx=max(e); th=.10*mx; out=[]; on=None; gap=0
    for i,v in enumerate(e+[0]*20):
        if v>th:
            if on is None: on=i
            last=i; gap=0
        elif on is not None:
            gap+=1
            if gap>=8: out.append((on/200,(last+1)/200,max(e[on:last+1])/mx)); on=None
    print(f.split('/')[-1], ' '.join('%.2f-%.2f(%.1f)'%o for o in out))
