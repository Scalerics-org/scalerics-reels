# clics.py: muestras casi en cero entre dos vecinas parecidas (el clic que deja silenceremove), en los últimos 120 ms y los primeros 60 de cada voz
import wave,array,glob,sys
ARR=len(sys.argv)>1
n=0
for f in sorted(glob.glob('assets/voice/*.wav')):
    r=wave.open(f); a=array.array('h',r.readframes(r.getnframes())); P=r.getparams(); r.close(); L=len(a)
    for i in [*range(1,2900),*range(L-5800,L-1)]:
        x,y,z=a[i-1],a[i],a[i+1]; m=(x+z)/2
        if x*z>0 and abs(m)>60 and abs(x-z)<0.45*abs(m) and abs(y)<0.3*abs(m): n+=1; a[i]=int(m) if ARR else y; print(f[13:],round((L-i)/48,1),'ms del final',x,y,z)
    if ARR and 'narrador' not in f: w=wave.open(f,'w'); w.setparams(P); w.writeframes(a.tobytes()); w.close()
print(n,'clics')
