# onda.py toma ...: envolvente cada 30 ms (dB) y f0 aproximado, para ver sílabas y silencios
import sys,subprocess,struct,math
for f in sys.argv[1:]:
    b=subprocess.run(['ffmpeg','-v','error','-i',f if '/' in f else f'partes/rec/{f}.wav','-f','s16le','-ac','1','-ar','8000','-'],capture_output=True).stdout
    a=struct.unpack('<%dh'%(len(b)//2),b); n=240; o=[]
    for i in range(0,len(a)-n,n):
        e=math.sqrt(sum(v*v for v in a[i:i+n])/n)/32768; o.append(max(-70,round(20*math.log10(e+1e-5))))
    print(f,round(len(a)/8000,2),' '.join(map(str,o)))
