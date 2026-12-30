# pausas.py: RMS (dB, 100 ms) del stem del resto alrededor de los tres cortes de música, para ver si el corte se nota
import subprocess,re,json,array,math
g=open('assets/audio/ganancia.txt').read(); T=json.loads(re.search(r'const T = (\{.*?\});',open('assets/tiempos3d.js').read()).group(1))
LEN=json.loads(re.search(r'const LEN = (\{.*?\});',open('assets/tiempos3d.js').read()).group(1))
a=array.array('f',subprocess.run(['ffmpeg','-loglevel','error','-i','assets/audio/stem-resto.wav','-af',f'volume={g}dB','-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout)
T['corte1']=T['m4']+LEN['m4']+.1; T['corte2']=T['n8']+LEN['n8']+.1; T['corte3']=T['m16']+LEN['m16']+.1; T['corte4']=T['n20']+LEN['n20']+.1
for k in ('corte1','corte2','corte3','corte4'): print(k,' '.join('%+.1f:%.0f'%(d/10,10*math.log10(sum(v*v for v in a[int((T[k]+d/10)*16000):][:1600])/1600+1e-12)) for d in range(-10,7)))
