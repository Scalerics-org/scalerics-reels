# banda.py stem.wav t...: RMS de 60 ms en 500 Hz-4 kHz (dB) en cada tiempo
import subprocess,sys,array,math
g=open('assets/audio/ganancia.txt').read()
a=array.array('f',subprocess.run(['ffmpeg','-loglevel','error','-i',sys.argv[1],'-af',f'volume={g}dB,highpass=f=500,highpass=f=500,lowpass=f=4000,lowpass=f=4000','-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout)
for t in map(float,sys.argv[2:]):
    b=max((10*math.log10(sum(v*v for v in a[i:i+960])/960+1e-12) for i in range(int((t-.02)*16000),int((t+.06)*16000),160)))
    print('%.2f: %.1f'%(t,b),end='  ')
print()
