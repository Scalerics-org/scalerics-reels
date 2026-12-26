# coro.py: suma las tres voces con el golpe de la "q" (el arranque después del silencio de la oclusión) alineado
import subprocess,struct
def lee(f): b=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','s16le','-ac','1','-ar','48000','-'],capture_output=True).stdout; return struct.unpack('<%dh'%(len(b)//2),b)
def golpe(a,n=240):  # ventanas de 5 ms entre 0,1 y 0,4 s: el mínimo y, desde ahí, la primera que pasa de -26 dB del pico
    e=[sum(v*v for v in a[i:i+n])/n for i in range(0,len(a)-n,n)]; pk=max(e); j=min(range(20,80),key=lambda k:e[k])
    while e[j]<pk*0.02: j+=1
    return j*n
V={k:lee(f'assets/voice/{k}.wav') for k in ('cw','cg','cl')}; G={k:golpe(a) for k,a in V.items()}; m=max(G.values()); K={'cw':0.62,'cg':0.62,'cl':0.5}
L=max(len(V[k])+m-G[k] for k in V); o=[0.0]*L
for k in V:
    for i,v in enumerate(V[k]): o[i+m-G[k]]+=v*K[k]
p=max(abs(v) for v in o); q=29000/p if p>29000 else 1
open('partes/tmp/coro.raw','wb').write(struct.pack('<%dh'%L,*[int(v*q) for v in o]))
subprocess.run('ffmpeg -v error -y -f s16le -ar 48000 -ac 1 -i partes/tmp/coro.raw assets/voice/coro.wav',shell=True); print({k:round(g/48000,3) for k,g in G.items()},'alineados en',round(m/48000,3))
