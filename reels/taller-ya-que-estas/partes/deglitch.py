# deglitch.py entrada.wav salida.wav: silenceremove (medir-tomas.sh) deja UNA muestra en cero a los 30 ms, en plena vocal: se interpola
import sys,wave,array
r=wave.open(sys.argv[1]); p=r.getparams(); a=array.array('h',r.readframes(p.nframes)); r.close(); n=0
for i in range(1400,1480):
    if i+1<len(a) and a[i]==0 and abs(a[i-1])>60 and abs(a[i+1])>60 and a[i-1]*a[i+1]>0: a[i]=(a[i-1]+a[i+1])//2; n+=1
w=wave.open(sys.argv[2],'w'); w.setparams(p); w.writeframes(a.tobytes()); w.close(); print(sys.argv[1],n)
