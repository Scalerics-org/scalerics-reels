# f0.py toma.wav...: tono mediano (Hz) por autocorrelación, para comparar las voces sin STT
import sys,subprocess,array
for f in sys.argv[1:]:
    a=array.array('h',subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar','8000','-f','s16le','-'],capture_output=True).stdout); R=[]
    for i in range(0,len(a)-480,160):
        w=a[i:i+480]; e=sum(v*v for v in w)
        if e<480*400*400: continue
        c=[((sum(w[k]*w[k+L] for k in range(480-L))/(480-L)*480/e),L) for L in range(18,100)]; mx=max(c)[0]; b=next(((v,L) for i,(v,L) in enumerate(c) if v>.86*mx and 0<i<len(c)-1 and v>=c[i-1][0] and v>=c[i+1][0]),max(c))
        if b[0]>.6: R.append(8000/b[1])
    R.sort(); print(f.split('/')[-1], round(R[len(R)//2]) if R else None, len(R))
