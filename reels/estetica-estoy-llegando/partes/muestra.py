# muestra.py voz.wav...: (r1) la muestra suelta casi en cero que deglitch.py no agarraba (c7, c16): vecinas del mismo signo y parecidas, y ella lejos de las dos
import sys,wave,array
for f in sys.argv[1:]:
    r=wave.open(f); p=r.getparams(); a=array.array('h',r.readframes(p.nframes)); r.close(); n=[]
    for i in range(1,len(a)-1):
        x,y,z=a[i-1],a[i],a[i+1]; m=(x+z)/2
        if x*z>0 and min(abs(x),abs(z))>600 and abs(x-z)<.4*abs(m) and abs(y-m)>.7*abs(m) and abs(y)<abs(m): a[i]=int(m); n.append((i,y,int(m)))
    if n: w=wave.open(f,'w'); w.setparams(p); w.writeframes(a.tobytes()); w.close(); print(f,n)
