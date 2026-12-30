# desclic.py voz.wav: muestras sueltas que saltan de sus vecinas (la muestra en cero de silenceremove en una cola baja): se interpolan en el lugar
import sys,wave,array
r=wave.open(sys.argv[1]); p=r.getparams(); a=array.array('h',r.readframes(p.nframes)); r.close(); n=[]
for i in [*range(300,min(3600,len(a)-12)),*range(max(3600,len(a)-9000),len(a)-12)]:
    v=[abs(a[j+1]-a[j]) for j in range(i-9,i+9) if j not in (i-1,i)]; m=(a[i-1]+a[i+1])/2; d=abs(a[i]-m)
    if d>2.5*max(v)+6 and abs(a[i-1]-a[i+1])<=2*max(v)+4: n.append((round(i/p.framerate,3),a[i],int(m))); a[i]=int(m)
w=wave.open(sys.argv[1],'w'); w.setparams(p); w.writeframes(a.tobytes()); w.close(); print(sys.argv[1].split('/')[-1],n)
