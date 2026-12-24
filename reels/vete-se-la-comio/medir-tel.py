# medir-tel.py: máxima momentánea con pasaaltos en 400 Hz (parlante de celular) alrededor de cada beat, y sin filtro
import subprocess,re,json
s=open('assets/tiempos3d.js').read(); T=json.loads(re.search(r'const T = (\{.*?\});',s).group(1)); P1=float(re.search(r'P1 = ([\d.]+)',s).group(1))
def mom(af,f='assets/audio/mezcla.wav'):
    o=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',f,'-af',af+'ebur128','-f','null','-'],capture_output=True,text=True).stderr
    return [(float(a),float(b)) for a,b in re.findall(r't:\s*([\d.]+)\s+TARGET.*?M:\s*(-?[\d.]+)',o)]
A,B=mom('highpass=f=400,'),mom('')
m=lambda L,a,b:max(x for t,x in L if a<=t<b)
for n,a,b in [('música P3',T['rot']+.3,T['p4']),('cohete 1',T['boom'],T['boom']+.6),('bostezo',T['p4s']+.4,T['p4i']+.05),('stinger',T['w9']+1.0,P1),('cohete 2',T['boom2'],T['boom2']+.5),('w5',T['w5'],T['w5']+1),('w9',T['w9'],T['w9']+.6),('i8',T['i8'],T['i8']+2)]: print(f'{n:10s} tel {m(A,a,b):6.1f}  completo {m(B,a,b):6.1f}')
