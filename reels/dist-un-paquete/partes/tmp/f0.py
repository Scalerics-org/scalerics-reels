import sys,wave,numpy as np
for f in sys.argv[1:]:
    w=wave.open(f);sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
    x=x[::3];sr//=3;N=640;f0=[];cen=[]
    for i in range(0,len(x)-N,160):
        s=x[i:i+N];
        if np.sqrt((s**2).mean())<.02: continue
        s=s-s.mean();a=np.correlate(s,s,'full')[N-1:];a/=a[0];lo,hi=int(sr/400),int(sr/70);k=lo+a[lo:hi].argmax()
        S=abs(np.fft.rfft(s*np.hanning(N)));fr=np.fft.rfftfreq(N,1/sr);cen.append((S*fr).sum()/S.sum())
        if a[k]>.5:f0.append(sr/k)
    print(f.split('/')[-1],'f0 med %.0f p10 %.0f p90 %.0f centroide %.0f'%(np.median(f0),*np.percentile(f0,[10,90]),np.median(cen)))
