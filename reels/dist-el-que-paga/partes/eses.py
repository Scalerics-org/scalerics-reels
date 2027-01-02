# eses.py voz.wav: de-esser por tramos. Donde la energía > 4,5 kHz supera a la de abajo - 3 dB, baja la banda alta hasta dejarla 5 dB bajo la vocal más fuerte
import sys,wave
import numpy as np
f=sys.argv[1]; r=wave.open(f); p=r.getparams(); a=np.frombuffer(r.readframes(p.nframes),np.int16)/32768; r.close()
n=1024; h=256; w=np.hanning(n); fr=np.fft.rfftfreq(n,1/p.framerate); hi=fr>4500; b=np.pad(a,(n,n)); o=np.zeros(len(b)); s=np.zeros(len(b))
S=[np.fft.rfft(b[i:i+n]*w) for i in range(0,len(b)-n,h)]; H=np.array([(abs(x[hi])**2).sum() for x in S]); L=np.array([(abs(x[~hi])**2).sum() for x in S]); ref=np.sort(L)[-8]*10**-.8
g=np.where(H>ref,np.sqrt(ref/np.maximum(H,1e-12)),1.); g=np.array([g[max(0,i-1):i+2].min() for i in range(len(g))])
for k,x in enumerate(S): x=x.copy(); x[hi]*=g[k]; o[k*h:k*h+n]+=np.fft.irfft(x)*w; s[k*h:k*h+n]+=w**2
o=(o/np.maximum(s,1e-6))[n:n+len(a)]
db=lambda v:round(10*np.log10(v),1)
print(f.split('/')[-1],'ese-vocal antes',db(H.max()/np.sort(L)[-8]),'después',db((H*g**2).max()/np.sort(L)[-8]))
w_=wave.open(f,'w'); w_.setparams(p); w_.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes()); w_.close()
