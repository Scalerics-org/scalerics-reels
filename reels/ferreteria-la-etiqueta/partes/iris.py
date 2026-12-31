# iris.py: nivel (dB, 50 ms) de la mezcla en el paso del cartel a la parte 2, y el salto entre muestras en "Subió."
import subprocess,array,math
a=array.array('f',subprocess.run(['ffmpeg','-loglevel','error','-i','assets/audio/mezcla.wav','-f','f32le','-ac','1','-ar','48000','-'],capture_output=True).stdout)
r=lambda t:'%d'%(10*math.log10(sum(v*v for v in a[int(t*48000):int((t+.05)*48000)])/2400+1e-12))
print('iris',' '.join(r(25.2+i*.05) for i in range(14))); m=max(range(int(12.70*48000),int(12.80*48000)),key=lambda i:abs(a[i+1]-a[i])); print('salto Subió',round(abs(a[m+1]-a[m]),3),'en',round(m/48000,3),[round(v,2) for v in a[m-3:m+5]])
